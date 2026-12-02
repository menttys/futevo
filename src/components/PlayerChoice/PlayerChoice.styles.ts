import { StyleSheet } from "react-native-unistyles"

export const styles = StyleSheet.create((theme) => ({
  players: {
    flexDirection: "row",
    gap: 8,
  },
  player: (selected: boolean, pressed: boolean) => ({
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingVertical: 8,
    paddingLeft: 8,
    paddingRight: 12,
    borderRadius: theme.radius.full,
    backgroundColor: selected ? theme.colors.dark : theme.colors.card,
    boxShadow: selected ? undefined : theme.shadows.card,
    opacity: pressed ? 0.85 : 1,
  }),
  playerName: (selected: boolean) => ({
    flex: 1,
    fontFamily: theme.fonts.semibold,
    fontSize: 14,
    color: selected ? theme.colors.white : theme.colors.text,
  }),
}))
