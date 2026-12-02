import type { Match, Player } from "@/@types/futevo"

export type ErrorRankingProps = {
  players: Player[]
  matches: Match[]
  onSelectPlayer: (playerId: Player["id"]) => void
}
