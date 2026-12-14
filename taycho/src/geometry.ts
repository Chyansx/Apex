export type Rect = { x: number; y: number; w: number; h: number }
export type Bounds = Pick<Rect, "w" | "h">
export type Placement = "free" | "max" | "left" | "right"
const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(max, n))

export function dimensions(rect: Rect, bounds: Bounds, min: Bounds): Rect {
  const w = Math.min(bounds.w, Math.max(min.w, rect.w))
  const h = Math.min(bounds.h, Math.max(min.h, rect.h))
  return { x: clamp(rect.x, 0, bounds.w - w), y: clamp(rect.y, 0, bounds.h - h), w, h }
}
export function position(mode: Placement, rect: Rect, bounds: Bounds, min: Bounds): Rect {
  if (mode === "free") return dimensions(rect, bounds, min)
  if (mode === "max") return { x: 0, y: 0, ...bounds }
  const w = Math.floor((bounds.w - 8) / 2)
  return { x: mode === "left" ? 0 : bounds.w - w, y: 0, w, h: bounds.h }
}
export function resize(start: Rect, side: string, dx: number, dy: number, bounds: Bounds, min: Bounds): Rect {
  const left = start.x
  const top = start.y
  const right = start.x + start.w
  const bottom = start.y + start.h
  const w = Math.min(min.w, bounds.w)
  const h = Math.min(min.h, bounds.h)
  const x = side.includes("w") ? clamp(left + dx, 0, right - w) : left
  const y = side.includes("n") ? clamp(top + dy, 0, bottom - h) : top
  const x2 = side.includes("e") ? clamp(right + dx, left + w, bounds.w) : right
  const y2 = side.includes("s") ? clamp(bottom + dy, top + h, bounds.h) : bottom
  return { x, y, w: x2 - x, h: y2 - y }
}
