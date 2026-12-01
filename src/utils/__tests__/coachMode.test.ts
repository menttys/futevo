import type { MatchPoint } from "@/@types/futevo"

import { computeHeatMap } from "../heatMap"
import { isBarePoint, isCoachMatch } from "../matchLabels"
import { computeScores } from "../matchScoring"

function point(overrides: Partial<MatchPoint>): MatchPoint {
  return {
    id: "p",
    team: "A",
    scoreAAfter: 0,
    scoreBAfter: 0,
    createdAt: "2026-01-01T00:00:00.000Z",
    ...overrides,
  }
}

describe("coach mode", () => {
  const scored = point({ id: "1", team: "A", zone: 5, attackType: "pingo", scoringPlayerId: "p1" })
  const lost = point({ id: "2", team: "B" })

  it("treats a missing mode as standard", () => {
    expect(isCoachMatch({})).toBe(false)
    expect(isCoachMatch({ mode: "standard" })).toBe(false)
    expect(isCoachMatch({ mode: "coach" })).toBe(true)
  })

  it("recognises only the one-tap lost point as bare", () => {
    expect(isBarePoint(lost)).toBe(true)
    expect(isBarePoint(scored)).toBe(false)
    expect(isBarePoint(point({ team: "B", ballOut: true }))).toBe(false)
    // Court mode's opponent-error point has no zone but is not a bare lost point.
    expect(isBarePoint(point({ attackType: "opponentError" }))).toBe(false)
  })

  it("counts lost points for the opponent and undo drops them cleanly", () => {
    const points = [scored, lost, lost]
    expect(computeScores(points)).toEqual({ scoreA: 1, scoreB: 2 })
    expect(computeScores(points.slice(0, -1))).toEqual({ scoreA: 1, scoreB: 1 })
  })

  it("keeps lost points out of the heat map", () => {
    const data = computeHeatMap([scored, lost])
    expect(data.total).toBe(1)
    expect(data.ballOut).toBe(0)
  })
})
