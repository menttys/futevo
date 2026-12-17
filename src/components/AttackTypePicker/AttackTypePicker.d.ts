import type { AttackTypeId } from "@/@types/futevo"

export type AttackTypePickerProps = {
  selected?: AttackTypeId
  // A landing in the row next to the net is always a pingo; anywhere deeper it never is.
  // Leave unset while there is no landing yet, to offer every type.
  landing?: "net" | "deep"
  onSelect: (attackType: AttackTypeId) => void
}
