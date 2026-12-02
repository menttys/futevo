import React, { useMemo, useState } from "react"
import { Pressable, Text, View } from "react-native"

import { PlayerAvatar } from "@/components/PlayerAvatar"
import { useLanguage } from "@/i18n"
import { computeErrorRanking } from "@/utils/playerStats"

import type { ErrorRankingProps } from "./ErrorRanking.d"
import { styles } from "./ErrorRanking.styles"

const COLLAPSED_ROWS = 3

// Who makes the most errors, across every match. Renders nothing until one has been recorded.
export function ErrorRanking({ players, matches, onSelectPlayer }: ErrorRankingProps) {
  const { t, currentLanguage } = useLanguage()
  const [expanded, setExpanded] = useState(false)

  // Errors by players since removed from the roster are left out.
  const rows = useMemo(
    () =>
      computeErrorRanking(matches).flatMap((row) => {
        const player = players.find((p) => p.id === row.playerId)
        return player ? [{ ...row, player }] : []
      }),
    [players, matches]
  )

  if (rows.length === 0) return null

  const shown = expanded ? rows : rows.slice(0, COLLAPSED_ROWS)

  return (
    <View style={styles.card}>
      <Text style={styles.title}>{t("players.errorRanking.title")}</Text>
      {shown.map((row, index) => (
        <Pressable
          key={row.playerId}
          accessibilityRole="button"
          onPress={() => onSelectPlayer(row.playerId)}
          style={({ pressed }) => styles.row(pressed)}
        >
          <Text style={styles.rank}>{index + 1}</Text>
          <PlayerAvatar
            name={row.player.name}
            photoUri={row.player.photoUri || undefined}
            size={32}
            tone="yellow"
          />
          <View style={styles.info}>
            <Text style={styles.name} numberOfLines={1}>
              {row.player.name}
            </Text>
            <Text style={styles.meta}>
              {t("players.errorRanking.meta", {
                count: row.matches,
                average: (row.errors / row.matches).toLocaleString(currentLanguage, {
                  maximumFractionDigits: 1,
                }),
              })}
            </Text>
          </View>
          <Text style={styles.errors}>{row.errors}</Text>
        </Pressable>
      ))}
      {rows.length > COLLAPSED_ROWS ? (
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ expanded }}
          onPress={() => setExpanded((current) => !current)}
          style={styles.toggle}
        >
          <Text style={styles.toggleLabel}>
            {expanded
              ? t("players.errorRanking.showLess")
              : t("players.errorRanking.showAll", { total: rows.length })}
          </Text>
        </Pressable>
      ) : null}
    </View>
  )
}
