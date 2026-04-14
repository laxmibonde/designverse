import { T } from '../../utils/constants.js'
import GlowButton from './GlowButton.jsx'
export default function Modal({ title, children, onClose }) {
  return (
    <div style={{ position:'fixed', inset:0, background:'#00000088', backdropFilter:'blur(6px)', zIndex:500, display:'flex', alignItems:'center', justifyContent:'center', animation:'fadeIn 0.2s ease' }}
      onClick={onClose}>
      <div style={{ background:T.surface, border:`1px solid ${T.border}`, borderRadius:20, padding:32, maxWidth:520, width:'90%', boxShadow:'0 40px 80px #00000080', animation:'fadeInUp 0.25s ease' }}
        onClick={e => e.stopPropagation()}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:24 }}>
          <h2 style={{ fontWeight:800, fontSize:20 }}>{title}</h2>
          <button onClick={onClose} style={{ background:'none', border:'none', cursor:'pointer', color:T.muted, fontSize:20, fontFamily:'inherit' }}>×</button>
        </div>
        {children}
      </div>
    </div>
  )
}
