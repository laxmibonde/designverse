import { T } from '../../utils/constants.js'
export default function SliderField({ label, value, min, max, onChange, unit = 'cm' }) {
  return (
    <div>
      <div style={{ display:'flex', justifyContent:'space-between', marginBottom:8 }}>
        <span style={{ fontSize:12, color:T.muted, fontWeight:600 }}>{label}</span>
        <span style={{ fontSize:12, fontWeight:700 }}>{value} {unit}</span>
      </div>
      <input type="range" min={min} max={max} value={value} onChange={e => onChange(Number(e.target.value))} />
    </div>
  )
}
