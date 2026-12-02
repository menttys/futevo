import React from "react"
import { Pressable, Text, View } from "react-native"

import { PlayerAvatar } from "@/components/PlayerAvatar"
import { firstName } from "@/utils/matchLabels"

import type { PlayerChoiceProps } from "./PlayerChoice.d"
import { styles } from "./PlayerChoice.styles"

// A row of player pills, one of which can be picked.
export function PlayerChoice({ players, selectedId, onSelect }: PlayerChoiceProps) {
  return (
    <View style={styles.players}>
      {players.map((player) => {
        const selected = selectedId === player.id
        return (
          <Pressable
            key={player.id}
            accessibilityRole="button"
            accessibilityState={{ selected }}
            onPress={() => onSelect(player.id)}
            style={({ pressed }) => styles.player(selected, pressed)}
          >
            <PlayerAvatar name={player.name} photoUri={player.photoUri} size={32} />
            <Text style={styles.playerName(selected)} numberOfLines={1}>
              {firstName(player.name)}
            </Text>
          </Pressable>
        )
      })}
    </View>
  )
}
