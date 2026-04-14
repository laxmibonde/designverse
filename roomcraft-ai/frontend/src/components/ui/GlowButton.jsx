import { T } from '../../utils/constants.js'

const SIZES = {
  xs: { padding:'5px 12px',  fontSize:11 },
  sm: { padding:'8px 18px',  fontSize:13 },
  md: { padding:'12px 28px', fontSize:15 },
  lg: { padding:'16px 40px', fontSize:17 },
}

const VARIANTS = {
  primary: { background:`linear-gradient(135deg,${T.accent},#8b5cf6)`, color:T.white,  boxShadow:`0 0 20px ${T.accentDim}` },
  ghost:   { background:'transparent',                                  color:T.text,   border:`1px solid ${T.border}` },
  danger:  { background:`linear-gradient(135deg,${T.red},#c0392b)`,    color:T.white  },
  gold:    { background:`linear-gradient(135deg,${T.gold},#e67e22)`,   color:'#1a1000' },
  success: { background:`linear-gradient(135deg,${T.green},#16a34a)`,  color:T.white  },
}

export default function GlowButton({ onClick, children, variant='primary', size='md', style={}, disabled=false }) {
  return (
    <button
      onClick={disabled ? undefined : onClick}
      disabled={disabled}
      style={{
        border:'none', cursor: disabled ? 'not-allowed' : 'pointer',
        fontFamily:'inherit', fontWeight:700, letterSpacing:'0.04em',
        transition:'all 0.18s', display:'inline-flex', alignItems:'center',
        gap:8, borderRadius:10, opacity: disabled ? 0.45 : 1,
        ...SIZES[size], ...VARIANTS[variant], ...style,
      }}
      onMouseEnter={e => { if (!disabled) e.currentTarget.style.transform = 'translateY(-2px) scale(1.03)' }}
      onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0) scale(1)' }}
    >
      {children}
    </button>
  )
}
