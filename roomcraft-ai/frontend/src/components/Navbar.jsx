import { T } from '../utils/constants.js'
import Badge from './ui/Badge.jsx'
import GlowButton from './ui/GlowButton.jsx'

export default function Navbar({ user, onNavigate }) {
  return (
    <nav style={{
      padding:'14px 32px', background: T.surface,
      borderBottom:`1px solid ${T.border}`,
      display:'flex', alignItems:'center', justifyContent:'space-between',
      position:'sticky', top:0, zIndex:100,
      backdropFilter:'blur(12px)',
    }}>
      <div style={{ display:'flex', alignItems:'center', gap:10, cursor:'pointer' }}
        onClick={() => onNavigate?.('landing')}>
        <div style={{
          width:36, height:36, borderRadius:10,
          background:`linear-gradient(135deg,${T.accent},#8b5cf6)`,
          display:'flex', alignItems:'center', justifyContent:'center',
          fontSize:18, boxShadow:`0 0 16px ${T.accentDim}`,
        }}>🏠</div>
        <span style={{ fontWeight:800, fontSize:18, letterSpacing:'-0.03em' }}>
          RoomCraft <span style={{ color:T.accent }}>AI</span>
        </span>
      </div>

      <div style={{ display:'flex', alignItems:'center', gap:10 }}>
        <Badge color={T.green}>BETA</Badge>
        {user ? (
          <>
            <span style={{ fontSize:13, color:T.muted }}>👋 {user.name || 'Designer'}</span>
            <GlowButton size="sm" onClick={() => onNavigate?.('designer')}>🎨 Designer</GlowButton>
            <GlowButton size="sm" variant="ghost" onClick={() => onNavigate?.('dashboard')}>Dashboard</GlowButton>
          </>
        ) : (
          <>
            <GlowButton size="sm" variant="ghost" onClick={() => onNavigate?.('auth')}>Log in</GlowButton>
            <GlowButton size="sm" onClick={() => onNavigate?.('onboarding')}>Get Started →</GlowButton>
          </>
        )}
      </div>
    </nav>
  )
}
