import { effectiveDimensions } from './dimensionUtils.js'

export function isColliding(a, b) {
  if (a.uid === b.uid) return false
  const da = effectiveDimensions(a)
  const db = effectiveDimensions(b)
  return !(a.x+da.w <= b.x || b.x+db.w <= a.x || a.y+da.d <= b.y || b.y+db.d <= a.y)
}

export function collidesWithAny(item, items) {
  return items.some(other => isColliding(item, other))
}

export function isOutOfBounds(item, room) {
  const { w, d } = effectiveDimensions(item)
  return item.x < 0 || item.y < 0 || item.x + w > room.width || item.y + d > room.depth
}

export function snapToGrid(v, step = 5) {
  return Math.round(v / step) * step
}

export function snapToWall(item, room, threshold = 12) {
  const { w, d } = effectiveDimensions(item)
  let { x, y } = item
  if (x < threshold)                       x = 0
  if (y < threshold)                       y = 0
  if (room.width  - (x + w) < threshold)  x = room.width  - w
  if (room.depth  - (y + d) < threshold)  y = room.depth  - d
  return { ...item, x, y }
}
