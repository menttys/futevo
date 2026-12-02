import React from "react"
import { Text, View } from "react-native"

import type { TeamSide } from "@/@types/futevo"
import { CourtNet } from "@/components/CourtNet"
import { ZoneHeatGrid } from "@/components/ZoneHeatGrid"
import { useLanguage } from "@/i18n"

import type { TeamZoneGridsProps } from "./TeamZoneGrids.d"
import { styles } from "./TeamZoneGrids.styles"

const SIDES: TeamSide[] = ["A", "B"]

// One grid per team: where on the opponent's half that team's points landed.
export function TeamZoneGrids({ points, homeName, awayName }: TeamZoneGridsProps) {
  const { t } = useLanguage()

  return (
    <View style={styles.root}>
      {SIDES.map((side) => (
        <View key={side} style={styles.column}>
          <Text style={styles.name(side === "B")} numberOfLines={1}>
            {t("match.scoredBy", { team: side === "A" ? homeName : awayName })}
          </Text>
          <CourtNet style={styles.net} accessibilityLabel={t("court.net")} />
          <ZoneHeatGrid points={points.filter((p) => p.team === side)} />
        </View>
      ))}
    </View>
  )
}
