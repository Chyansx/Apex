import assert from "node:assert/strict"
import test from "node:test"
import { dimensions, position, resize } from "../src/geometry.ts"

const min = { w: 360, h: 300 }
const bounds = { w: 1245, h: 722 }
const start = { x: 260, y: 80, w: 644, h: 460 }

test("restore clamps an old wide-screen window, including when the viewport is smaller than its minimum", () => {
  assert.deepEqual(dimensions(start, { w: 280, h: 225 }, min), { x: 0, y: 0, w: 280, h: 225 })
  const smaller = dimensions(start, { w: 855, h: 410 }, min)
  assert.deepEqual(smaller, { x: 211, y: 0, w: 644, h: 410 })
  const left = position("left", smaller, bounds, min)
  const right = position("right", smaller, bounds, min)
  assert.equal(left.w, right.w)
  assert.equal(right.x + right.w, bounds.w)
  assert.ok(right.x - left.w >= 8)
  assert.deepEqual(position("free", start, bounds, min), start)
})

test("each resize handle preserves the opposite edge across overshoot in both directions", () => {
  for (const edge of ["n", "s", "e", "w", "ne", "nw", "sw", "se"]) {
    for (const dx of [-1000, 37, 1000]) for (const dy of [-1000, -105, 1000]) {
      const next = resize(start, edge, dx, dy, bounds, min)
      assert.deepEqual(next, dimensions(next, bounds, min))
      if (edge.includes("w")) assert.equal(next.x + next.w, start.x + start.w)
      else assert.equal(next.x, start.x)
      if (edge.includes("n")) assert.equal(next.y + next.h, start.y + start.h)
      else assert.equal(next.y, start.y)
    }
  }
})
