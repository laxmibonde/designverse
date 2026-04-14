import { T } from '../utils/constants.js'
import { fitScoreLabel } from '../utils/dimensionUtils.js'

export default function FitScore({ score }) {
  const { text, color } = fitScoreLabel(score)
  return (
    <div style={{ display:'flex', alignItems:'center', gap:10, background:T.card, border:`1px solid ${T.border}`, borderRadius:10, padding:'7px 16px' }}>
      <span style={{ fontSize:11, color:T.muted, fontWeight:700, letterSpacing:'0.07em' }}>FIT</span>
      <div style={{ width:64, height:5, background:T.border, borderRadius:3, overflow:'hidden' }}>
        <div style={{ width:`${score}%`, height:'100%', background:color, borderRadius:3, transition:'width 0.5s' }} />
      </div>
      <span style={{ fontWeight:900, fontSize:16, color, minWidth:38 }}>{score}%</span>
    </div>
  )
}
