import { T } from '../utils/constants.js'
import GlowButton from './ui/GlowButton.jsx'

export default function Toolbar({ selectedItem, onRotate, onRemove, onAlignWall, onCentre, view, onViewChange }) {
  return (
    <div style={{ padding:'8px 16px', background:T.surface, borderBottom:`1px solid ${T.border}`, display:'flex', gap:10, alignItems:'center', minHeight:46, flexShrink:0 }}>

      {/* View toggle */}
      <div style={{ display:'flex', background:T.card, borderRadius:8, border:`1px solid ${T.border}`, overflow:'hidden', marginRight:8 }}>
        {['2D','3D'].map(v => (
          <button key={v} onClick={() => onViewChange(v.toLowerCase())}
            style={{ padding:'6px 16px', border:'none', cursor:'pointer', fontFamily:'inherit', fontWeight:700, fontSize:12, background:view===v.toLowerCase()?T.accent:'transparent', color:view===v.toLowerCase()?T.white:T.muted, transition:'all 0.15s' }}>
            {v}
          </button>
        ))}
      </div>

      {selectedItem ? (
        <>
          <span style={{ fontSize:13, color:T.muted }}>
            Selected: <strong style={{ color:T.text }}>{selectedItem.emoji} {selectedItem.label}</strong>
            <span style={{ marginLeft:10, color:T.muted, fontSize:12 }}>({selectedItem.x},{selectedItem.y}) · {selectedItem.rotation}°</span>
          </span>
          <div style={{ width:1, height:20, background:T.border, margin:'0 4px' }} />
          <GlowButton size="sm" variant="ghost" onClick={onRotate}>↻ Rotate</GlowButton>
          <GlowButton size="sm" variant="ghost" onClick={onAlignWall}>⬛ Snap Wall</GlowButton>
          <GlowButton size="sm" variant="ghost" onClick={onCentre}>⊙ Centre</GlowButton>
          <GlowButton size="sm" variant="danger" onClick={onRemove}>🗑 Remove</GlowButton>
          <span style={{ fontSize:11, color:T.muted, marginLeft:8 }}>Arrow keys · R = rotate · Del = remove · Ctrl+Z = undo</span>
        </>
      ) : (
        <span style={{ fontSize:13, color:T.muted }}>Click a furniture item to select it · Drag to move · Arrow keys for precision</span>
      )}
    </div>
  )
}
