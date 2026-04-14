import { T } from '../../utils/constants.js'
export default function ColorPicker({ colors, active, onSelect }) {
  return (
    <div style={{ display:'flex', flexWrap:'wrap', gap:7 }}>
      {colors.map(c => (
        <div key={c} onClick={() => onSelect(c)}
          style={{ width:28, height:28, borderRadius:7, background:c, cursor:'pointer', border:`2px solid ${active===c?T.accent:'transparent'}`, boxShadow:active===c?`0 0 0 1px ${T.accent}`:'none', transition:'all 0.15s' }}
          title={c} />
      ))}
    </div>
  )
}
