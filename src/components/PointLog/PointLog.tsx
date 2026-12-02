import React from "react"
import { Text, View } from "react-native"

import { useLanguage } from "@/i18n"
import { pointZone } from "@/utils/courtZone"
import { isBarePoint } from "@/utils/matchLabels"

import type { PointLogProps } from "./PointLog.d"
import { styles } from "./PointLog.styles"

export function PointLog({ points, teamA, teamB }: PointLogProps) {
  const { t } = useLanguage()

  return (
    <View style={styles.root}>
      {[...points].reverse().map((point, index) => {
        const teamPlayers = point.team === "A" ? teamA : teamB
        const scorer = point.ballOut
          ? undefined
          : teamPlayers.find((p) => p.id === point.scoringPlayerId)
        const erred = [...teamA, ...teamB].find((p) => p.id === point.errorPlayerId)
        // An older coach-mode "Point lost" carries no zone or attack, only the fact it was lost.
        const bare = isBarePoint(point)
        const zone = pointZone(point)
        const attackLabel = point.attackType
          ? t(`attackTypes.${point.attackType}`)
          : point.ballOut || bare
            ? undefined
            : t("match.defaultAttack")
        return (
          <View key={point.id} style={styles.row(index === points.length - 1)}>
            <View style={styles.dot(point.team)} />
            <Text style={styles.label}>
              {t("match.pointLogEntry", {
                number: points.length - index,
                side: point.team,
                where: point.ballOut
                  ? t("match.ballOut")
                  : bare
                    ? t("match.pointLost")
                    : zone
                      ? t("match.zone", { zone })
                      : attackLabel,
              })}
              {attackLabel && (zone || bare) ? ` · ${attackLabel}` : ""}
              {erred ? ` · ${t("match.errorBy", { name: erred.name })}` : ""}
              {scorer ? ` · ${scorer.name}` : ""}
            </Text>
            <Text style={styles.score}>
              {point.scoreAAfter}–{point.scoreBAfter}
            </Text>
          </View>
        )
      })}
    </View>
  )
}
