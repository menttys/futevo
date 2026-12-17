import React, { useState } from "react"
import { Pressable, ScrollView, Text, View } from "react-native"

import { RouteProp, useNavigation, useRoute } from "@react-navigation/native"
import { StackNavigationProp } from "@react-navigation/stack"

import type { AttackTypeId, CourtZone, Player, TeamSide } from "@/@types/futevo"
import { AppButton } from "@/components/AppButton"
import { AttackTypePicker } from "@/components/AttackTypePicker"
import { CourtGrid } from "@/components/CourtGrid"
import { PlayerChoice } from "@/components/PlayerChoice"
import { useMatches } from "@/hooks/useMatches"
import { useLanguage } from "@/i18n"
import { MatchesStackParamList } from "@/navigation/types"
import { useMatchStore } from "@/store/matchState"
import { usePlayerStore } from "@/store/playerState"
import { useTournamentStore } from "@/store/tournamentState"
import { isCoachMatch, sideLabel } from "@/utils/matchLabels"

import { styles } from "./PointEntryScreen.styles"

type NavigationProp = StackNavigationProp<MatchesStackParamList, "PointEntry">
type PointEntryRouteProp = RouteProp<MatchesStackParamList, "PointEntry">

// Three taps: where it landed, which attack, who scored (or, on an opponent error, who made it).
// A sheet over the live score.
export function PointEntryScreen() {
  const { t } = useLanguage()
  const navigation = useNavigation<NavigationProp>()
  const { matchId, team } = useRoute<PointEntryRouteProp>().params
  const allPlayers = usePlayerStore((s) => s.players) ?? []
  const match = useMatchStore((s) => s.matches?.find((m) => m.id === matchId))
  const tournament = useTournamentStore((s) => s.tournaments?.find((tr) => tr.id === match?.tournamentId))
  const { addPoint } = useMatches()

  const [zone, setZone] = useState<CourtZone | undefined>()
  const [attackType, setAttackType] = useState<AttackTypeId | undefined>()
  // The scorer, or on an opponent error the player who made it.
  const [playerId, setPlayerId] = useState<string | undefined>()

  if (!match) return null

  const playersOf = (side: TeamSide) =>
    (side === "A" ? match.teamA : match.teamB)
      .map((id) => allPlayers.find((p) => p.id === id))
      .filter((p): p is Player => !!p)
  const playerName = (id: string) => allPlayers.find((p) => p.id === id)?.name ?? t("common.unknownPlayer")
  const teamName = sideLabel(match, tournament, team, playerName)

  // The point is decided on the opposing half, so that's the only court shown.
  const opponent: TeamSide = team === "A" ? "B" : "A"
  const isError = attackType === "opponentError"
  const lost = isCoachMatch(match) && team === "B"
  const choices = playersOf(isError ? opponent : team)
  // Attack type is optional: without one the point is logged as a plain attack.
  // A player is required whenever that team has known players. An error needs no landing zone:
  // the ball may never have reached the court.
  const hasPlayer = choices.length === 0 || !!playerId
  const canConfirm = hasPlayer && (isError || zone !== undefined)

  const nextA = match.scoreA + (team === "A" ? 1 : 0)
  const nextB = match.scoreB + (team === "B" ? 1 : 0)

  // The grid is drawn net at top: zones 1-3 are always a pingo, deeper zones never are.
  const landing = zone === undefined ? undefined : zone <= 3 ? "net" : "deep"

  const handleSelectZone = (nextZone: CourtZone) => {
    // Tapping the selected zone again clears it.
    const selected = zone === nextZone ? undefined : nextZone
    setZone(selected)
    if (selected === undefined) return
    if (selected <= 3) {
      if (isError) setPlayerId(undefined)
      setAttackType("pingo")
    } else {
      setAttackType((current) => (current === "pingo" ? undefined : current))
    }
  }

  const handleSelectAttack = (next: AttackTypeId) => {
    // Pingo is the only option at the net, so it can't be cleared.
    if (landing === "net") return
    const selected = attackType === next ? undefined : next
    // Switching to or from opponent error changes which team is picked from.
    if ((selected === "opponentError") !== isError) setPlayerId(undefined)
    setAttackType(selected)
  }

  const handleConfirm = () => {
    if (!canConfirm) return
    addPoint(match.id, team, {
      zone,
      attackType,
      ...(isError ? { errorPlayerId: playerId } : { scoringPlayerId: playerId }),
    })
    const updated = useMatchStore.getState().matches?.find((m) => m.id === match.id)
    if (updated?.status === "completed") {
      // A finishing point goes to the result.
      navigation.navigate("MatchDetail", { matchId: match.id })
      return
    }
    // Live or status screen directly below the sheet: just close the sheet to return to it.
    const { routes, index } = navigation.getState()
    const below = routes[index - 1]?.name
    if (below === "LiveMatch" || below === "MatchStatus") {
      navigation.goBack()
      return
    }
    // Otherwise (e.g. a deep link) open the live match.
    navigation.navigate("LiveMatch", { matchId: match.id })
  }

  return (
    <View style={styles.root}>
      <Pressable
        style={styles.dismissArea}
        onPress={() => navigation.goBack()}
        accessibilityRole="button"
        accessibilityLabel={t("common.cancel")}
      />
      <View style={styles.sheet}>
        <View style={styles.grabber} />
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <View style={styles.header}>
            <View style={styles.headerText}>
              <Text style={styles.eyebrow}>{t(lost ? "match.pointLost" : "point.pointFor")}</Text>
              <Text style={styles.team} numberOfLines={1}>
                {teamName}
              </Text>
            </View>
            <View style={styles.preview}>
              <Text style={styles.previewText}>{`${nextA}–${nextB}`}</Text>
            </View>
          </View>

          <View>
            <Text style={styles.step}>{t("point.stepWhere")}</Text>
            <CourtGrid side={opponent} selectedZone={zone} onSelectZone={handleSelectZone} />
            <Text style={styles.note}>{t("point.courtNote")}</Text>
          </View>

          <View>
            <Text style={styles.step}>{t("point.stepAttack")}</Text>
            <AttackTypePicker
              selected={attackType}
              landing={landing}
              onSelect={handleSelectAttack}
            />
          </View>

          {choices.length > 0 ? (
            <View>
              <Text style={styles.step}>{t(isError ? "point.stepError" : "point.stepWho")}</Text>
              <PlayerChoice
                players={choices}
                selectedId={playerId}
                onSelect={(next) => setPlayerId((current) => (current === next ? undefined : next))}
              />
            </View>
          ) : null}
        </ScrollView>

        <View style={styles.footer}>
          <AppButton label={t("point.save")} disabled={!canConfirm} onPress={handleConfirm} style={styles.save} />
          <Pressable accessibilityRole="button" onPress={() => navigation.goBack()} style={styles.cancel}>
            <Text style={styles.cancelLabel}>{t("common.cancel")}</Text>
          </Pressable>
        </View>
      </View>
    </View>
  )
}
