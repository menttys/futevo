import type { CourtZone, MatchPoint, TeamSide } from "@/@types/futevo"

// Zones read the same on either half: net at the top (1-3), seen from the baseline of the team
// that owns the half. Court mode locates zones as drawn on screen, where the top half (Team B)
// is upside down relative to that, so its zones are turned 180°.
export function displayZone(side: TeamSide, screenZone: CourtZone): CourtZone {
  return side === "B" ? ((10 - screenZone) as CourtZone) : screenZone
}

// The zone of a recorded point, ready to show or count. Only court-mode points carry `landedAt`
// and are stored in screen numbering; points from the entry grid are already net-at-top.
export function pointZone(point: Pick<MatchPoint, "zone" | "landedAt">): CourtZone | undefined {
  if (!point.zone || !point.landedAt) return point.zone
  return displayZone(point.landedAt.y < 0.5 ? "B" : "A", point.zone)
}
