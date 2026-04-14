import { T } from '../../utils/constants.js'

export default function Toast({ msg, type = 'info' }) {
  const colors = {
    success: { bg: T.green + '22', border: T.green + '66', color: T.green },
    error:   { bg: T.red   + '22', border: T.red   + '66', color: T.red   },
    info:    { bg: T.accent+ '22', border: T.accent + '66', color: T.accent },
  }
  const c = colors[type] || colors.info
  return (
    <div style={{
      position:'fixed', bottom:28, right:28, zIndex:9999,
      background: c.bg, border:`1px solid ${c.border}`,
      borderRadius:14, padding:'13px 22px',
      fontSize:14, fontWeight:600, color: T.text,
      backdropFilter:'blur(12px)',
      boxShadow:'0 8px 32px #00000060',
      animation:'slideUp 0.3s ease',
      display:'flex', alignItems:'center', gap:10,
      fontFamily:'inherit',
    }}>
      <span style={{ color: c.color, fontSize:18 }}>
        {type === 'success' ? '✅' : type === 'error' ? '❌' : 'ℹ️'}
      </span>
      {msg}
    </div>
  )
}
