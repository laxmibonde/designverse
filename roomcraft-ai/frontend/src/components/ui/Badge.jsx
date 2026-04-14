import { T } from '../../utils/constants.js'

export default function Badge({ children, color = T.accent, size = 'sm' }) {
  const sizes = { xs: { fontSize:10, padding:'1px 7px' }, sm: { fontSize:11, padding:'2px 10px' }, md: { fontSize:13, padding:'4px 14px' } }
  return (
    <span style={{
      background:`${color}22`, color, border:`1px solid ${color}44`,
      borderRadius:20, fontWeight:700, letterSpacing:'0.06em',
      display:'inline-flex', alignItems:'center', gap:4,
      ...sizes[size],
    }}>
      {children}
    </span>
  )
}
