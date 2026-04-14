import { effectiveDimensions } from './dimensionUtils.js'

export function placeAbove(item, anchor) {
  const { w, d } = effectiveDimensions(item)
  return { ...item, x: anchor.x + Math.round((effectiveDimensions(anchor).w - w) / 2), y: Math.max(0, anchor.y - d - 10) }
}

export function placeBelow(item, anchor, room) {
  const { w, d } = effectiveDimensions(item)
  const { d: ad } = effectiveDimensions(anchor)
  return { ...item, x: anchor.x + Math.round((effectiveDimensions(anchor).w - w) / 2), y: Math.min(room.depth - d, anchor.y + ad + 10) }
}

export function placeLeft(item, anchor) {
  const { w, d } = effectiveDimensions(item)
  const { d: ad } = effectiveDimensions(anchor)
  return { ...item, x: Math.max(0, anchor.x - w - 10), y: anchor.y + Math.round((ad - d) / 2) }
}

export function placeRight(item, anchor, room) {
  const { w, d } = effectiveDimensions(item)
  const { w: aw, d: ad } = effectiveDimensions(anchor)
  return { ...item, x: Math.min(room.width - w, anchor.x + aw + 10), y: anchor.y + Math.round((ad - d) / 2) }
}

export function placeCentre(item, room) {
  const { w, d } = effectiveDimensions(item)
  return { ...item, x: Math.round((room.width - w) / 2), y: Math.round((room.depth - d) / 2) }
}

export function alignToNearestWall(item, room) {
  const { w, d } = effectiveDimensions(item)
  const dists = [item.x, room.width-(item.x+w), item.y, room.depth-(item.y+d)]
  const min   = Math.min(...dists)
  if (min === dists[0]) return { ...item, x: 0 }
  if (min === dists[1]) return { ...item, x: room.width  - w }
  if (min === dists[2]) return { ...item, y: 0 }
  return { ...item, y: room.depth - d }
}
