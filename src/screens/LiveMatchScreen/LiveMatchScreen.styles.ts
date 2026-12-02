import { StyleSheet } from "react-native-unistyles"

import { WEB_CONTENT } from "@/constants/Platform"

type PointTone = "home" | "away" | "scored" | "lost"

export const styles = StyleSheet.create((theme, rt) => ({
  root: {
    flex: 1,
    backgroundColor: theme.colors.background,
    paddingTop: rt.insets.top,
  },
  courtMode: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: theme.radius.full,
    backgroundColor: theme.colors.wash,
  },
  courtModeLabel: {
    fontFamily: theme.fonts.semibold,
    fontSize: 12.5,
    color: theme.colors.text,
  },
  content: {
    ...WEB_CONTENT,
    flexGrow: 1,
    paddingHorizontal: theme.gutter,
    paddingBottom: Math.max(rt.insets.bottom, 16) + 12,
    gap: 12,
  },
  // Two side-by-side tap targets. Standard: Home blue-black, Away brand yellow.
  // Coach: scored green, lost red.
  pointButton: (tone: PointTone, pressed: boolean) => ({
    flex: 1,
    paddingHorizontal: 12,
    paddingVertical: 14,
    borderRadius: theme.radius.xl,
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    backgroundColor: {
      home: theme.colors.teamA,
      away: theme.colors.primary,
      scored: theme.colors.success,
      lost: theme.colors.dangerAlt,
    }[tone],
    opacity: pressed ? 0.85 : 1,
  }),
  pointHint: {
    textAlign: "center",
    fontFamily: theme.fonts.semibold,
    fontSize: 11,
    letterSpacing: 1.3,
    textTransform: "uppercase",
    color: theme.colors.text,
  },
  pointHintOnDark: {
    textAlign: "center",
    fontFamily: theme.fonts.semibold,
    fontSize: 11,
    letterSpacing: 1.3,
    textTransform: "uppercase",
    color: theme.colors.white,
  },
  pointLabel: {
    fontFamily: theme.fonts.display,
    fontSize: 18.5,
    letterSpacing: -0.4,
    color: theme.colors.text,
    textAlign: "center",
  },
  pointLabelOnDark: {
    fontFamily: theme.fonts.display,
    fontSize: 18.5,
    letterSpacing: -0.4,
    color: theme.colors.white,
    textAlign: "center",
  },
  // Undo and Finish close the page, pushed to the bottom when the content is short.
  actions: {
    marginTop: "auto",
    paddingTop: 12,
    gap: 10,
  },
  actionRow: {
    flexDirection: "row",
    gap: 8,
  },
  action: {
    flex: 1,
  },
  // A horizontal ScrollView grows by default, which would stretch the chips down the page.
  chipsScroll: {
    flexGrow: 0,
  },
  chips: {
    gap: 8,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: theme.radius.full,
    backgroundColor: theme.colors.wash,
  },
  chipLabel: {
    fontFamily: theme.fonts.semibold,
    fontSize: 12,
    color: theme.colors.text,
  },
  contentWide: {
    paddingHorizontal: 44,
  },
  row: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 20,
  },
  colMain: {
    flex: 1,
    gap: 12,
  },
  colSide: {
    width: 380,
    flexShrink: 0,
    gap: 12,
  },
  pointRow: {
    flexDirection: "row",
    gap: 12,
  },
  pointButtonSquare: {
    aspectRatio: 1,
  },
  pointButtonWide: {
    height: 220,
  },
  hint: {
    textAlign: "center",
    fontFamily: theme.fonts.regular,
    fontSize: 12,
    color: theme.colors.textMuted,
  },
  chipsWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  lastCard: {
    gap: 12,
    padding: 18,
    borderRadius: theme.radius.card,
    backgroundColor: theme.colors.card,
    boxShadow: theme.shadows.card,
  },
  lastLabel: {
    fontFamily: theme.fonts.semibold,
    fontSize: 10.5,
    letterSpacing: 1.3,
    textTransform: "uppercase",
    color: theme.colors.text,
  },
  lastRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  lastDot: (tone: PointTone) => ({
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: {
      home: theme.colors.dark,
      away: theme.colors.purple,
      scored: theme.colors.success,
      lost: theme.colors.dangerAlt,
    }[tone],
  }),
  lastScore: {
    width: 48,
    fontFamily: theme.fonts.displayBold,
    fontSize: 11,
    color: theme.colors.text,
    fontVariant: ["tabular-nums"],
  },
  lastPlayer: {
    width: 70,
    fontFamily: theme.fonts.semibold,
    fontSize: 14,
    color: theme.colors.text,
  },
  lastDetail: {
    flex: 1,
    fontFamily: theme.fonts.regular,
    fontSize: 13,
    color: theme.colors.textMuted,
  },
}))
