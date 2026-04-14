export const clamp = (v, min, max) => Math.max(min, Math.min(max, v))
export const uid   = () => Math.random().toString(36).slice(2, 9)
export const inchToCm = (i) => Math.round(i * 2.54)
export const ftToCm   = (f) => Math.round(f * 30.48)

export function parseDimensionString(str) {
  if (!str) return null
  const nums = str.match(/[\d.]+/g)?.map(Number)
  if (!nums || nums.length < 2) return null
  const unit    = /inch|in\b/i.test(str) ? 'in' : /ft|feet|foot/i.test(str) ? 'ft' : 'cm'
  const convert = unit === 'in' ? inchToCm : unit === 'ft' ? ftToCm : v => v
  const [w=0, d=0, h=0] = nums.map(convert)
  return { w: Math.round(w), d: Math.round(d), h: Math.round(h) }
}

export function fitScore(room, items) {
  if (!items.length) return 0
  const roomArea = (room.width / 100) * (room.depth / 100)
  const used     = items.reduce((s, it) => s + (it.w / 100) * (it.d / 100), 0)
  const ratio    = used / roomArea
  return Math.round(Math.max(0, 100 - Math.abs(ratio - 0.45) * 200))
}

export function fitScoreLabel(score) {
  if (score >= 80) return { text: 'Excellent space usage!',   color: '#22d3a0' }
  if (score >= 60) return { text: 'Good balance.',            color: '#22d3a0' }
  if (score >= 40) return { text: 'Room has open space.',     color: '#f5c842' }
  if (score >= 20) return { text: 'Add more furniture.',      color: '#f5c842' }
  return               { text: 'Very sparse – add items.',   color: '#ff5f6d' }
}

export function effectiveDimensions(item) {
  const rotated = item.rotation % 180 !== 0
  return { w: rotated ? item.d : item.w, d: rotated ? item.w : item.d }
}
