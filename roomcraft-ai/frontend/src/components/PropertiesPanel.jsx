import { T } from '../utils/constants.js'
import GlowButton from './ui/GlowButton.jsx'
import Badge from './ui/Badge.jsx'

export default function PropertiesPanel({ item, onRotate, onRemove }) {
  if (!item) return null
  return (
    <aside style={{ width:192, background:T.surface, borderLeft:`1px solid ${T.border}`, padding:16, flexShrink:0, overflowY:'auto', animation:'slideInRight 0.2s ease both' }}>
      <p style={{ fontSize:11, color:T.muted, fontWeight:700, letterSpacing:'0.08em', marginBottom:16 }}>PROPERTIES</p>
      <div style={{ fontSize:40, textAlign:'center', marginBottom:12 }}>{item.emoji}</div>
      <div style={{ fontWeight:700, fontSize:14, textAlign:'center', marginBottom:4 }}>{item.label}</div>
      <div style={{ fontSize:12, color:T.muted, textAlign:'center', marginBottom:18 }}>{item.w}×{item.d}×{item.h} cm</div>

      {item.isAmazon && (
        <div style={{ background:T.gold+'18', border:`1px solid ${T.gold}44`, borderRadius:8, padding:'6px 10px', textAlign:'center', fontSize:12, color:T.gold, fontWeight:700, marginBottom:16 }}>
          📦 Amazon Product
        </div>
      )}

      <div style={{ display:'flex', flexDirection:'column', gap:8, fontSize:12, marginBottom:20 }}>
        <Row label="X" value={`${item.x} cm`} />
        <Row label="Y" value={`${item.y} cm`} />
        <Row label="Rotation" value={`${item.rotation}°`} />
        <Row label="Category" value={item.category || '—'} />
      </div>

      <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
        <GlowButton size="sm" variant="ghost" onClick={onRotate} style={{ width:'100%', justifyContent:'center' }}>↻ Rotate 90°</GlowButton>
        <GlowButton size="sm" variant="danger" onClick={onRemove} style={{ width:'100%', justifyContent:'center' }}>🗑 Remove</GlowButton>
      </div>
    </aside>
  )
}

function Row({ label, value }) {
  return (
    <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
      <span style={{ color:'#6b6b88' }}>{label}</span>
      <span style={{ fontWeight:700, color:'#e8e8f0' }}>{value}</span>
    </div>
  )
}
