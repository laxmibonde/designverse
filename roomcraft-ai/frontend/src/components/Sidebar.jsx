import { useState } from 'react'
import { T, FURNITURE_LIBRARY, WALL_COLORS, FLOOR_COLORS } from '../utils/constants.js'
import { fitScoreLabel } from '../utils/dimensionUtils.js'
import GlowButton from './ui/GlowButton.jsx'
import Badge from './ui/Badge.jsx'

export default function Sidebar({ panel, onPanel, onAddFurniture, room, onRoomChange, amazonState, onAmazonChange, onParseAmazon, onAddAmazon, aiState, onGetSuggestions, onAutoLayout, score, items }) {
  return (
    <aside style={{ width:272, background:T.surface, borderRight:`1px solid ${T.border}`, display:'flex', flexDirection:'column', flexShrink:0, overflow:'hidden' }}>
      {/* Tabs */}
      <div style={{ display:'flex', borderBottom:`1px solid ${T.border}`, flexShrink:0 }}>
        {[{ id:'furniture',icon:'🛋️' },{ id:'room',icon:'🏠' },{ id:'amazon',icon:'🔗' },{ id:'ai',icon:'🤖' }].map(p => (
          <button key={p.id} onClick={() => onPanel(p.id)} title={p.id} style={{ flex:1, padding:'13px 0', border:'none', cursor:'pointer', fontFamily:'inherit', fontSize:20, background:panel===p.id?T.card:'transparent', borderBottom:panel===p.id?`2px solid ${T.accent}`:'2px solid transparent', transition:'all 0.18s', color:panel===p.id?T.white:T.muted }}>
            {p.icon}
          </button>
        ))}
      </div>
      <div style={{ flex:1, overflowY:'auto', padding:16 }}>
        {panel === 'furniture' && <FurniturePanel onAdd={onAddFurniture} />}
        {panel === 'room'      && <RoomPanel room={room} onChange={onRoomChange} />}
        {panel === 'amazon'    && <AmazonPanel state={amazonState} onChange={onAmazonChange} onParse={onParseAmazon} onAdd={onAddAmazon} />}
        {panel === 'ai'        && <AIPanel state={aiState} onSuggest={onGetSuggestions} onAutoLayout={onAutoLayout} score={score} items={items} room={room} />}
      </div>
    </aside>
  )
}

function SectionLabel({ children }) {
  return <p style={{ fontSize:11, color:T.muted, fontWeight:700, letterSpacing:'0.08em', marginBottom:10 }}>{children}</p>
}

function FurniturePanel({ onAdd }) {
  const [cat, setCat] = useState('all')
  const filtered = FURNITURE_LIBRARY.filter(f => cat === 'all' || f.category === cat)
  return (
    <div>
      <SectionLabel>FURNITURE LIBRARY</SectionLabel>
      <div style={{ display:'flex', gap:5, flexWrap:'wrap', marginBottom:12 }}>
        {['all','seating','bedroom','dining','office','living','decor'].map(c => (
          <button key={c} onClick={() => setCat(c)} style={{ padding:'3px 9px', border:`1px solid ${cat===c?T.accent:T.border}`, borderRadius:20, background:cat===c?T.accent+'22':'transparent', color:cat===c?T.accent:T.muted, fontSize:11, fontWeight:700, cursor:'pointer', fontFamily:'inherit', textTransform:'capitalize', transition:'all 0.15s' }}>{c}</button>
        ))}
      </div>
      <div style={{ display:'flex', flexDirection:'column', gap:7 }}>
        {filtered.map(f => (
          <div key={f.id} onClick={() => onAdd(f)}
            style={{ display:'flex', alignItems:'center', gap:12, padding:'10px 14px', background:T.card, border:`1px solid ${T.border}`, borderRadius:10, cursor:'pointer', transition:'all 0.15s' }}
            onMouseEnter={e => { e.currentTarget.style.borderColor=T.accent+'66'; e.currentTarget.style.background=T.accent+'0d' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor=T.border; e.currentTarget.style.background=T.card }}>
            <span style={{ fontSize:20, flexShrink:0 }}>{f.emoji}</span>
            <div style={{ minWidth:0 }}>
              <div style={{ fontWeight:700, fontSize:13 }}>{f.name}</div>
              <div style={{ fontSize:11, color:T.muted }}>{f.w}×{f.d}×{f.h} cm</div>
            </div>
            <div style={{ marginLeft:'auto', width:12, height:12, borderRadius:3, background:f.color, flexShrink:0, border:'1px solid #ffffff22' }} />
          </div>
        ))}
      </div>
    </div>
  )
}

function RoomPanel({ room, onChange }) {
  return (
    <div style={{ display:'flex', flexDirection:'column', gap:22 }}>
      <SectionLabel>ROOM DIMENSIONS</SectionLabel>
      {[{ key:'width',label:'Width',min:150,max:800 },{ key:'depth',label:'Depth',min:150,max:800 },{ key:'height',label:'Height',min:200,max:450 }].map(f => (
        <div key={f.key}>
          <div style={{ display:'flex', justifyContent:'space-between', marginBottom:8 }}>
            <span style={{ fontSize:12, color:T.muted, fontWeight:600 }}>{f.label}</span>
            <span style={{ fontSize:12, fontWeight:700 }}>{room[f.key]} cm</span>
          </div>
          <input type="range" min={f.min} max={f.max} value={room[f.key]} onChange={e => onChange({ [f.key]:Number(e.target.value) })} />
        </div>
      ))}
      <SectionLabel>WALL COLOR</SectionLabel>
      <div style={{ display:'flex', flexWrap:'wrap', gap:7 }}>
        {WALL_COLORS.map(c => <Swatch key={c} color={c} active={room.wallColor===c} onSelect={() => onChange({ wallColor:c })} />)}
      </div>
      <SectionLabel>FLOOR COLOR</SectionLabel>
      <div style={{ display:'flex', flexWrap:'wrap', gap:7 }}>
        {FLOOR_COLORS.map(c => <Swatch key={c} color={c} active={room.floorColor===c} onSelect={() => onChange({ floorColor:c })} />)}
      </div>
    </div>
  )
}

function Swatch({ color, active, onSelect }) {
  return (
    <div onClick={onSelect} style={{ width:30, height:30, borderRadius:7, background:color, cursor:'pointer', border:`2px solid ${active?T.accent:'transparent'}`, boxShadow:active?`0 0 0 1px ${T.accent}`:'none', transition:'all 0.15s' }} title={color} />
  )
}

function AmazonPanel({ state, onChange, onParse, onAdd }) {
  return (
    <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
      <SectionLabel>AMAZON PRODUCT</SectionLabel>
      <p style={{ fontSize:13, color:T.muted, lineHeight:1.7 }}>Paste any Amazon product URL. AI extracts dimensions automatically.</p>
      <textarea placeholder="https://amazon.com/dp/..." rows={3} value={state.url} onChange={e => onChange({ url:e.target.value })} style={{ resize:'vertical', fontSize:13 }} />
      <GlowButton onClick={onParse} disabled={state.loading || !state.url.trim()} style={{ width:'100%', justifyContent:'center' }}>
        {state.loading ? '⏳ Analyzing…' : '🔍 Extract Product'}
      </GlowButton>
      {state.error && <p style={{ color:T.red, fontSize:13 }}>{state.error}</p>}
      {state.result && (
        <div style={{ background:T.card, border:`1px solid ${T.green}44`, borderRadius:14, padding:18 }}>
          <div style={{ fontSize:28, marginBottom:8 }}>{state.result.emoji || '📦'}</div>
          <div style={{ fontWeight:700, fontSize:14, marginBottom:4 }}>{state.result.name}</div>
          <div style={{ fontSize:12, color:T.muted, marginBottom:14 }}>{state.result.width}W × {state.result.depth}D × {state.result.height}H cm</div>
          <GlowButton variant="gold" size="sm" onClick={onAdd} style={{ width:'100%', justifyContent:'center' }}>➕ Add to Room</GlowButton>
        </div>
      )}
      <div style={{ background:T.card, border:`1px solid ${T.border}`, borderRadius:12, padding:14 }}>
        <p style={{ fontSize:12, color:T.muted, lineHeight:1.65 }}>💡 AI estimates dimensions if not listed in the URL.</p>
      </div>
    </div>
  )
}

function AIPanel({ state, onSuggest, onAutoLayout, score, items, room }) {
  const { text, color } = fitScoreLabel(score)
  const catColor = { layout:T.accent, color:T.gold, furniture:T.green, decor:T.red }
  return (
    <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
      <SectionLabel>AI DESIGN ASSISTANT</SectionLabel>
      <GlowButton onClick={onSuggest} disabled={state.loading} style={{ width:'100%', justifyContent:'center' }}>
        {state.loading ? '🤔 Thinking…' : '✨ Get AI Suggestions'}
      </GlowButton>
      <GlowButton variant="ghost" onClick={onAutoLayout} disabled={state.autoLoading} style={{ width:'100%', justifyContent:'center' }}>
        {state.autoLoading ? '⏳ Generating…' : '🪄 AI Auto-Layout'}
      </GlowButton>
      {state.error && <p style={{ color:T.red, fontSize:13 }}>{state.error}</p>}
      {state.suggestions && (
        <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
          {state.suggestions.map((s,i) => (
            <div key={i} style={{ background:T.card, border:`1px solid ${T.border}`, borderRadius:12, padding:14 }}>
              <Badge color={catColor[s.category]||T.accent} size="xs">{s.category}</Badge>
              <p style={{ fontSize:13, lineHeight:1.65, marginTop:8 }}>{s.tip}</p>
            </div>
          ))}
        </div>
      )}
      <div style={{ background:T.card, border:`1px solid ${T.border}`, borderRadius:14, padding:16 }}>
        <div style={{ display:'flex', justifyContent:'space-between', marginBottom:10 }}>
          <span style={{ fontSize:12, fontWeight:700, color:T.muted }}>FIT SCORE</span>
          <span style={{ fontSize:20, fontWeight:900, color }}>{score}%</span>
        </div>
        <div style={{ height:7, background:T.border, borderRadius:4, overflow:'hidden', marginBottom:10 }}>
          <div style={{ width:`${score}%`, height:'100%', background:color, borderRadius:4, transition:'width 0.6s' }} />
        </div>
        <p style={{ fontSize:12, color:T.muted }}>{text}</p>
        <p style={{ fontSize:12, color:T.muted, marginTop:4 }}>{items.length} items · {room.width}×{room.depth} cm</p>
      </div>
    </div>
  )
}
