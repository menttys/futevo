import type { Match, MatchPoint } from "@/@types/futevo"
import { computePlayerRecord, computePlayerStats, playerInsights } from "@/utils/playerStats"

const match = (
  id: string,
  teamA: [string, string],
  teamB: [string, string],
  winner: "A" | "B",
  completedAt: string,
  status: Match["status"] = "completed"
): Match => ({
  id,
  userId: "u1",
  teamA,
  teamB,
  targetScore: 18,
  winBy: 2,
  status,
  winner: status === "completed" ? winner : undefined,
  scoreA: winner === "A" ? 18 : 12,
  scoreB: winner === "B" ? 18 : 12,
  points: [],
  createdAt: completedAt,
  completedAt,
})

describe("computePlayerRecord", () => {
  const matches = [
    match("1", ["rafa", "bel"], ["duda", "leo"], "A", "2026-11-01T10:00:00.000Z"),
    match("2", ["duda", "rafa"], ["bel", "leo"], "B", "2026-11-02T10:00:00.000Z"),
    match("3", ["leo", "tati"], ["rafa", "bel"], "B", "2026-11-03T10:00:00.000Z"),
    match("4", ["rafa", "bel"], ["duda", "leo"], "A", "2026-11-04T10:00:00.000Z", "in_progress"),
  ]

  it("counts completed matches and wins on either side", () => {
    const record = computePlayerRecord("rafa", matches)
    expect(record.played).toBe(3)
    expect(record.wins).toBe(2)
  })

  it("lists recent results newest first", () => {
    expect(computePlayerRecord("rafa", matches).lastResults).toEqual([true, false, true])
  })

  it("picks the most frequent partner", () => {
    expect(computePlayerRecord("rafa", matches).bestPartnerId).toBe("bel")
  })

  it("is empty for a player with no completed matches", () => {
    expect(computePlayerRecord("nobody", matches)).toEqual({
      played: 0,
      wins: 0,
      bestPartnerId: undefined,
      lastResults: [],
    })
  })
})

describe("mistakes", () => {
  const error: MatchPoint = {
    id: "p1",
    team: "A",
    attackType: "opponentError",
    errorPlayerId: "duda",
    scoreAAfter: 1,
    scoreBAfter: 0,
    createdAt: "2026-11-01T10:00:00.000Z",
  }

  it("counts an error against who made it and scores it for nobody", () => {
    const [duda, rafa] = computePlayerStats([error], ["duda", "rafa"])
    expect(duda).toMatchObject({ points: 0, mistakes: 1 })
    expect(rafa).toMatchObject({ points: 0, mistakes: 0 })
  })

  it("adds up errors across matches, including live ones", () => {
    const matches = ["completed", "in_progress"].map((status, index) => ({
      ...match(
        String(index),
        ["rafa", "bel"],
        ["duda", "leo"],
        "A",
        "2026-11-01T10:00:00.000Z",
        status as Match["status"]
      ),
      points: [error],
    }))
    expect(playerInsights("duda", matches, (id) => id).mistakes).toBe(2)
  })
})
