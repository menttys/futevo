import { StyleSheet } from "react-native-unistyles"

export const styles = StyleSheet.create((theme) => ({
  card: {
    marginTop: 8,
    padding: 14,
    gap: 4,
    borderRadius: theme.radius.lg,
    backgroundColor: theme.colors.card,
    boxShadow: theme.shadows.card,
  },
  title: {
    marginBottom: 4,
    fontFamily: theme.fonts.semibold,
    fontSize: 10.5,
    letterSpacing: 1.3,
    textTransform: "uppercase",
    color: theme.colors.text,
  },
  row: (pressed: boolean) => ({
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingVertical: 6,
    opacity: pressed ? 0.7 : 1,
  }),
  rank: {
    width: 20,
    fontFamily: theme.fonts.semibold,
    fontSize: 13,
    color: theme.colors.textMuted,
    fontVariant: ["tabular-nums"],
  },
  info: {
    flex: 1,
  },
  name: {
    fontFamily: theme.fonts.semibold,
    fontSize: 14,
    color: theme.colors.text,
  },
  meta: {
    fontFamily: theme.fonts.regular,
    fontSize: 11.5,
    color: theme.colors.textMuted,
  },
  errors: {
    fontFamily: theme.fonts.display,
    fontSize: 17,
    color: theme.colors.text,
    fontVariant: ["tabular-nums"],
  },
  toggle: {
    alignSelf: "center",
    paddingTop: 6,
    paddingHorizontal: 12,
  },
  toggleLabel: {
    fontFamily: theme.fonts.semibold,
    fontSize: 13,
    color: theme.colors.text,
  },
}))
