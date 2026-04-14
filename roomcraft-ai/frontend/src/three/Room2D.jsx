import { T, CANVAS_SCALE } from '../utils/constants.js'
import { effectiveDimensions } from '../utils/dimensionUtils.js'

export default function Room2D({ room, items, selected, dragging, canvasRef, onItemMouseDown, onCanvasClick }) {
  const W = Math.round(room.width  * CANVAS_SCALE)
  const H = Math.round(room.depth  * CANVAS_SCALE)

  return (
    <div style={{ flex:1, overflow:'auto', display:'flex', alignItems:'center', justifyContent:'center', padding:48, background:'#07070f' }}>
      {/* Ruler labels */}
      <div style={{ position:'relative' }}>
        <div style={{ position:'absolute', top:-28, left:0, fontSize:12, color:T.muted, fontWeight:600 }}>{room.width} cm</div>
        <div style={{ position:'absolute', left:-36, top:H/2, fontSize:12, color:T.muted, fontWeight:600, writingMode:'vertical-rl', transform:'rotate(180deg)' }}>{room.depth} cm</div>

        {/* Room canvas */}
        <div
          ref={canvasRef}
          onClick={onCanvasClick}
          style={{
            position:'relative',
            width:W, height:H,
            background:room.floorColor,
            border:`14px solid ${room.wallColor}`,
            borderRadius:3,
            boxShadow:`0 0 0 1px #00000040, 0 32px 80px #00000090, inset 0 0 40px #00000018`,
            flexShrink:0,
            cursor:'default',
            backgroundImage:'repeating-linear-gradient(0deg,#00000009 0px,#00000009 1px,transparent 1px,transparent 40px),repeating-linear-gradient(90deg,#00000009 0px,#00000009 1px,transparent 1px,transparent 40px)',
          }}
        >
          {items.map(item => <FurnitureBlock key={item.uid} item={item} selected={selected===item.uid} dragging={dragging===item.uid} onMouseDown={onItemMouseDown} />)}
        </div>
      </div>
    </div>
  )
}

function FurnitureBlock({ item, selected, dragging, onMouseDown }) {
  const { w, d } = effectiveDimensions(item)
  const displayW = w * CANVAS_SCALE
  const displayH = d * CANVAS_SCALE

  return (
    <div
      onMouseDown={e => onMouseDown(e, item.uid)}
      style={{
        position:'absolute',
        left:  item.x * CANVAS_SCALE,
        top:   item.y * CANVAS_SCALE,
        width:  displayW,
        height: displayH,
        background: item.color,
        borderRadius: 5,
        cursor: dragging ? 'grabbing' : 'grab',
        border: selected ? `2px solid ${T.accent}` : '2px solid transparent',
        boxShadow: selected
          ? `0 0 0 1px ${T.accent}88, 0 6px 20px #00000060`
          : '0 4px 14px #00000050',
        display:'flex', alignItems:'center', justifyContent:'center', flexDirection:'column',
        userSelect:'none',
        transition: dragging ? 'none' : 'box-shadow 0.15s, border 0.15s',
        zIndex: selected ? 10 : 1,
        overflow:'hidden',
      }}
    >
      <span style={{ fontSize: Math.min(displayW, displayH) * 0.32, lineHeight:1, pointerEvents:'none' }}>
        {item.emoji}
      </span>
      {displayW > 50 && displayH > 26 && (
        <span style={{ fontSize:Math.min(10, displayW * 0.08), color:'#fff', fontWeight:700, opacity:0.85, pointerEvents:'none', marginTop:2, textShadow:'0 1px 3px #000', textAlign:'center', padding:'0 3px' }}>
          {item.label}
        </span>
      )}
      {item.isAmazon && (
        <div style={{ position:'absolute', top:-7, right:-7, background:T.gold, borderRadius:6, width:15, height:15, display:'flex', alignItems:'center', justifyContent:'center', fontSize:8, fontWeight:900, color:'#1a1000', boxShadow:'0 2px 6px #00000060' }}>A</div>
      )}
    </div>
  )
}
