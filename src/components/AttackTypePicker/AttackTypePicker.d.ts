import type { AttackTypeId } from "@/@types/futevo"

export type AttackTypePickerProps = {
  selected?: AttackTypeId
  // Set when the landing is away from the net, where a pingo is not possible.
  hidePingo?: boolean
  onSelect: (attackType: AttackTypeId) => void
}
