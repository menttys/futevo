import { StyleSheet } from "react-native-unistyles"

export const styles = StyleSheet.create((theme) => ({
  root: {
    flexDirection: "row",
    gap: 14,
  },
  column: {
    flex: 1,
    minWidth: 0,
    gap: 6,
  },
  name: (away: boolean) => ({
    fontFamily: theme.fonts.semibold,
    fontSize: 12,
    color: away ? theme.colors.purple : theme.colors.text,
  }),
  net: {
    height: 5,
  },
}))
