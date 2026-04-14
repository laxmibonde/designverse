import { T } from '../utils/constants.js'
import { fitScoreLabel } from '../utils/dimensionUtils.js'
import GlowButton from './ui/GlowButton.jsx'
import Badge from './ui/Badge.jsx'

export default function AiPanel({ state, onSuggest, onAutoLayout, score, items, room }) {
  const { text, color } = fitScoreLabel(score)
  const catColor = { layout:T.accent, color:T.gold, furniture:T.green, decor:T.red }
  return (
    <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
      <GlowButton onClick={onSuggest} disabled={state.loading} style={{ width:'100%', justifyContent:'center' }}>
        {state.loading ? '🤔 Thinking…' : '✨ Get AI Suggestions'}
      </GlowButton>
      <GlowButton variant="ghost" onClick={onAutoLayout} disabled={state.autoLoading} style={{ width:'100%', justifyContent:'center' }}>
        {state.autoLoading ? '⏳ Generating…' : '🪄 AI Auto-Layout'}
      </GlowButton>
      {state.error && <p style={{ color:T.red, fontSize:13 }}>{state.error}</p>}
      {state.suggestions?.map((s,i) => (
        <div key={i} style={{ background:T.card, border:`1px solid ${T.border}`, borderRadius:12, padding:14 }}>
          <Badge color={catColor[s.category]||T.accent} size="xs">{s.category}</Badge>
          <p style={{ fontSize:13, lineHeight:1.65, marginTop:8 }}>{s.tip}</p>
        </div>
      ))}
      <div style={{ background:T.card, border:`1px solid ${T.border}`, borderRadius:14, padding:16 }}>
        <div style={{ display:'flex', justifyContent:'space-between', marginBottom:10 }}>
          <span style={{ fontSize:12, fontWeight:700, color:T.muted }}>FIT SCORE</span>
          <span style={{ fontSize:20, fontWeight:900, color }}>{score}%</span>
        </div>
        <div style={{ height:7, background:T.border, borderRadius:4, overflow:'hidden', marginBottom:8 }}>
          <div style={{ width:`${score}%`, height:'100%', background:color, borderRadius:4, transition:'width 0.6s' }} />
        </div>
        <p style={{ fontSize:12, color:T.muted }}>{text}</p>
      </div>
    </div>
  )
}
