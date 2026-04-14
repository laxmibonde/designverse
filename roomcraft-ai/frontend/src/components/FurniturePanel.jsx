import { useState } from 'react'
import { T, FURNITURE_LIBRARY } from '../utils/constants.js'

const CATS = ['all','seating','bedroom','dining','office','living','decor','lighting','kitchen']

export default function FurniturePanel({ onAdd }) {
  const [cat, setCat] = useState('all')
  const filtered = FURNITURE_LIBRARY.filter(f => cat === 'all' || f.category === cat)
  return (
    <div>
      <div style={{ display:'flex', gap:5, flexWrap:'wrap', marginBottom:12 }}>
        {CATS.map(c => (
          <button key={c} onClick={() => setCat(c)}
            style={{ padding:'3px 9px', border:`1px solid ${cat===c?T.accent:T.border}`, borderRadius:20, background:cat===c?T.accent+'22':'transparent', color:cat===c?T.accent:T.muted, fontSize:11, fontWeight:700, cursor:'pointer', fontFamily:'inherit', textTransform:'capitalize', transition:'all 0.15s' }}>
            {c}
          </button>
        ))}
      </div>
      <div style={{ display:'flex', flexDirection:'column', gap:7 }}>
        {filtered.map(f => (
          <div key={f.id} onClick={() => onAdd(f)}
            style={{ display:'flex', alignItems:'center', gap:12, padding:'10px 14px', background:T.card, border:`1px solid ${T.border}`, borderRadius:10, cursor:'pointer', transition:'all 0.15s' }}
            onMouseEnter={e => { e.currentTarget.style.borderColor=T.accent+'66'; e.currentTarget.style.background=T.accent+'0d' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor=T.border; e.currentTarget.style.background=T.card }}>
            <span style={{ fontSize:20 }}>{f.emoji}</span>
            <div>
              <div style={{ fontWeight:700, fontSize:13 }}>{f.name}</div>
              <div style={{ fontSize:11, color:T.muted }}>{f.w}×{f.d}×{f.h} cm</div>
            </div>
            <div style={{ marginLeft:'auto', width:12, height:12, borderRadius:3, background:f.color, border:'1px solid #ffffff22' }} />
          </div>
        ))}
      </div>
    </div>
  )
}
