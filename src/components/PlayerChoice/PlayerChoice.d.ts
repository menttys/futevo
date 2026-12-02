import type { Player } from "@/@types/futevo"

export type PlayerChoiceProps = {
  players: Player[]
  selectedId?: Player["id"]
  onSelect: (playerId: Player["id"]) => void
}
