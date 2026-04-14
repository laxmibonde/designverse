/**
 * SnapSystem.js
 * Smart snapping helpers: wall snap, grid snap, object alignment.
 */

export const SNAP_THRESHOLD = 12   // cm
export const GRID_STEP      = 5    // cm

export function gridSnap(value, step = GRID_STEP) {
  return Math.round(value / step) * step
}

/**
 * Snap item to room walls if within threshold.
 */
export function wallSnap(item, room, threshold = SNAP_THRESHOLD) {
  const fw = item.rotation % 180 !== 0 ? item.d : item.w
  const fd = item.rotation % 180 !== 0 ? item.w : item.d
  let { x, y } = item

  if (x                       < threshold) x = 0
  if (y                       < threshold) y = 0
  if (room.width  - (x + fw) < threshold) x = room.width  - fw
  if (room.depth  - (y + fd) < threshold) y = room.depth  - fd

  return { ...item, x, y }
}

/**
 * Snap item to align with another item's edge.
 */
export function alignSnap(moving, others, threshold = SNAP_THRESHOLD) {
  let { x, y } = moving
  const mw = moving.rotation % 180 !== 0 ? moving.d : moving.w
  const md = moving.rotation % 180 !== 0 ? moving.w : moving.d

  for (const other of others) {
    if (other.uid === moving.uid) continue
    const ow = other.rotation % 180 !== 0 ? other.d : other.w
    const od = other.rotation % 180 !== 0 ? other.w : other.d

    // Left edge align
    if (Math.abs(x - other.x) < threshold)         x = other.x
    if (Math.abs(x - (other.x + ow)) < threshold)  x = other.x + ow
    if (Math.abs((x + mw) - other.x) < threshold)  x = other.x - mw

    // Top edge align
    if (Math.abs(y - other.y) < threshold)         y = other.y
    if (Math.abs(y - (other.y + od)) < threshold)  y = other.y + od
    if (Math.abs((y + md) - other.y) < threshold)  y = other.y - md
  }

  return { ...moving, x, y }
}
