import { T } from '../utils/constants.js'

/**
 * Isometric 3D SVG renderer – pure SVG, no WebGL required.
 * Renders walls, floor, and all furniture as isometric boxes.
 */
export default function Room3D({ room, items, selected }) {
  const S   = 0.32          // iso scale factor
  const WH  = room.height * S * 0.38   // visual wall height

  // Isometric projection: world(x,z,y) → screen(sx,sy)
  const iso = (x, z, y = 0) => ({
    sx: (x - z) * Math.cos(Math.PI / 6) * S,
    sy: (x + z) * Math.sin(Math.PI / 6) * S - y * S,
  })

  const W = room.width
  const D = room.depth

  const svgW = (W + D) * S * 1.05 + 100
  const svgH = (W + D) * S * 0.55 + WH + 60
  const cx   = svgW / 2
  const cy   = WH + 30

  const path = (pts) => pts.map((p, i) => `${i===0?'M':'L'}${cx+p.sx},${cy+p.sy}`).join(' ') + 'Z'

  // ── Room surfaces ──────────────────────────────────────────────────────────
  const floorPts = [iso(0,0), iso(W,0), iso(W,D), iso(0,D)]
  const lWallPts = [iso(0,0), iso(0,D), iso(0,D,WH/S), iso(0,0,WH/S)]
  const bWallPts = [iso(0,0), iso(W,0), iso(W,0,WH/S), iso(0,0,WH/S)]

  return (
    <div style={{ flex:1, overflow:'auto', display:'flex', alignItems:'center', justifyContent:'center', padding:40, background:'#07070f' }}>
      <svg width={svgW} height={svgH} style={{ overflow:'visible', display:'block' }}>
        <defs>
          <filter id="iso-shadow">
            <feDropShadow dx="3" dy="6" stdDeviation="8" floodColor="#000" floodOpacity="0.5" />
          </filter>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge><feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>

        {/* Floor */}
        <path d={path(floorPts)} fill={room.floorColor} stroke="#00000028" strokeWidth={1} />

        {/* Left wall */}
        <path d={path(lWallPts)} fill={room.wallColor} stroke="#00000018" strokeWidth={1}
          style={{ filter:'brightness(0.82)' }} />

        {/* Back wall */}
        <path d={path(bWallPts)} fill={room.wallColor} stroke="#00000018" strokeWidth={1}
          style={{ filter:'brightness(0.94)' }} />

        {/* Furniture – sort back-to-front */}
        {[...items]
          .sort((a, b) => (a.x + a.y) - (b.x + b.y))
          .map(item => <IsoBox key={item.uid} item={item} iso={iso} cx={cx} cy={cy} selected={selected === item.uid} path={path} />)
        }

        {/* Dimension labels */}
        {(() => {
          const p1 = iso(W/2, D, 0)
          const p2 = iso(0,   D/2, 0)
          return (
            <>
              <text x={cx+p1.sx} y={cy+p1.sy+18} textAnchor="middle" fontSize={12} fill={T.muted} fontFamily="Sora,sans-serif" fontWeight="600">{W} cm</text>
              <text x={cx+p2.sx-18} y={cy+p2.sy} textAnchor="middle" fontSize={12} fill={T.muted} fontFamily="Sora,sans-serif" fontWeight="600"
                transform={`rotate(-30,${cx+p2.sx-18},${cy+p2.sy})`}>{D} cm</text>
            </>
          )
        })()}
      </svg>
    </div>
  )
}

function IsoBox({ item, iso, cx, cy, selected, path }) {
  // Account for rotation (swap w/d if rotated 90/270)
  const rotated = item.rotation % 180 !== 0
  const fw  = rotated ? item.d : item.w
  const fd  = rotated ? item.w : item.d
  const fh  = item.h
  const fx  = item.x
  const fz  = item.y

  const p  = (x, z, y=0) => iso(fx+x, fz+z, y)

  // 6 faces of the box; we only render top, front, right
  const top   = [p(0,0,fh), p(fw,0,fh), p(fw,fd,fh), p(0,fd,fh)]
  const front = [p(0,fd,0),  p(fw,fd,0), p(fw,fd,fh), p(0,fd,fh)]
  const right = [p(fw,0,0),  p(fw,fd,0), p(fw,fd,fh), p(fw,0,fh)]

  const toPath = (pts) => pts.map((p,i) => `${i===0?'M':'L'}${cx+p.sx},${cy+p.sy}`).join(' ') + 'Z'

  const topPos = iso(fx + fw/2, fz + fd/2, fh + 4)
  const baseColor = item.color || '#6b7280'

  // Lighten/darken helpers via opacity layers
  return (
    <g filter="url(#iso-shadow)">
      {/* Front face – darkest */}
      <path d={toPath(front)} fill={baseColor} stroke={selected?T.accent:'#00000030'} strokeWidth={selected?2:1}
        style={{ filter:'brightness(0.68)' }} />
      {/* Right face – medium */}
      <path d={toPath(right)} fill={baseColor} stroke={selected?T.accent:'#00000030'} strokeWidth={selected?2:1}
        style={{ filter:'brightness(0.55)' }} />
      {/* Top face – brightest */}
      <path d={toPath(top)} fill={baseColor} stroke={selected?T.accent:'#00000025'} strokeWidth={selected?2:1} />

      {/* Selected glow overlay */}
      {selected && (
        <path d={toPath(top)} fill={T.accent} fillOpacity="0.18" />
      )}

      {/* Emoji label on top */}
      <text x={cx+topPos.sx} y={cy+topPos.sy} textAnchor="middle" dominantBaseline="middle"
        fontSize={Math.min(fw, fd) * 0.25} style={{ pointerEvents:'none', userSelect:'none' }}>
        {item.emoji}
      </text>
    </g>
  )
}
