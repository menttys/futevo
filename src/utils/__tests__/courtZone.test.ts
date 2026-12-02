import { displayZone, pointZone } from "../courtZone"

describe("displayZone", () => {
  it("turns the top half 180° so its net row reads 1-3", () => {
    expect([7, 8, 9].map((z) => displayZone("B", z as 7 | 8 | 9))).toEqual([3, 2, 1])
  })

  it("leaves the bottom half as drawn", () => {
    expect(displayZone("A", 2)).toBe(2)
  })
})

describe("pointZone", () => {
  it("normalises a court-mode landing on the top half", () => {
    expect(pointZone({ zone: 8, landedAt: { x: 0.5, y: 0.45 } })).toBe(2)
  })

  it("keeps a court-mode landing on the bottom half", () => {
    expect(pointZone({ zone: 2, landedAt: { x: 0.5, y: 0.55 } })).toBe(2)
  })

  it("keeps a zone picked on the entry grid", () => {
    expect(pointZone({ zone: 8 })).toBe(8)
  })

  it("has no zone for a point without one", () => {
    expect(pointZone({ landedAt: { x: 1.2, y: 0.1 } })).toBeUndefined()
  })
})
