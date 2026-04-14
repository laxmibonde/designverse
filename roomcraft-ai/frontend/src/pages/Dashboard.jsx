import { T } from '../utils/constants.js'
import Navbar from '../components/Navbar.jsx'
import GlowButton from '../components/ui/GlowButton.jsx'
import Badge from '../components/ui/Badge.jsx'
import { useApp } from '../context/AppContext.jsx'

export default function Dashboard({ onNavigate, user }) {
  const { rooms } = useApp()

  return (
    <div style={{ minHeight:'100vh', background:T.bg, color:T.text, fontFamily:'inherit' }}>
      <Navbar user={user} onNavigate={onNavigate} />

      <div style={{ maxWidth:1100, margin:'0 auto', padding:'48px 24px' }}>
        {/* Header */}
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:48 }}>
          <div>
            <h1 style={{ fontWeight:800, fontSize:32, letterSpacing:'-0.03em', marginBottom:6 }}>
              {user?.houseName ? `${user.houseName}'s Dashboard` : 'My Designs'}
            </h1>
            <p style={{ color:T.muted, fontSize:15 }}>Welcome back, {user?.name || 'Designer'} 👋</p>
          </div>
          <GlowButton onClick={() => onNavigate('designer')}>+ New Design</GlowButton>
        </div>

        {/* Stats */}
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(180px,1fr))', gap:16, marginBottom:48 }}>
          {[
            { label:'Saved Designs', value: rooms.length || 0,  icon:'💾', color:T.accent },
            { label:'Room Type',     value: user?.roomType || '—', icon:'🏠', color:T.gold  },
            { label:'Style',         value: user?.style    || '—', icon:'🎨', color:T.green },
          ].map(s => (
            <div key={s.label} style={{ background:T.card, border:`1px solid ${T.border}`, borderRadius:16, padding:24 }}>
              <div style={{ fontSize:26, marginBottom:8 }}>{s.icon}</div>
              <div style={{ fontWeight:800, fontSize:22, color:s.color, marginBottom:4 }}>{s.value}</div>
              <div style={{ fontSize:13, color:T.muted }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Saved rooms */}
        <h2 style={{ fontWeight:700, fontSize:20, marginBottom:20 }}>Saved Rooms</h2>
        {rooms.length === 0 ? (
          <div style={{
            background:T.card, border:`2px dashed ${T.border}`, borderRadius:20,
            padding:'64px 40px', textAlign:'center',
          }}>
            <div style={{ fontSize:48, marginBottom:16 }}>🏠</div>
            <p style={{ fontSize:16, color:T.muted, marginBottom:24 }}>No saved designs yet. Start creating!</p>
            <GlowButton onClick={() => onNavigate('designer')}>→ Open Room Designer</GlowButton>
          </div>
        ) : (
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(260px,1fr))', gap:20 }}>
            {rooms.map(room => (
              <div key={room.id}
                style={{ background:T.card, border:`1px solid ${T.border}`, borderRadius:16, overflow:'hidden', transition:'all 0.2s', cursor:'pointer' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor=T.accent+'55'; e.currentTarget.style.transform='translateY(-3px)' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor=T.border; e.currentTarget.style.transform='translateY(0)' }}>
                {/* Room preview */}
                <div style={{ height:130, background:'#0d0d18', display:'flex', alignItems:'center', justifyContent:'center', fontSize:40 }}>
                  🏠
                </div>
                <div style={{ padding:18 }}>
                  <div style={{ fontWeight:700, marginBottom:4 }}>{room.name || 'Untitled Room'}</div>
                  <div style={{ fontSize:12, color:T.muted, marginBottom:12 }}>
                    {room.width}×{room.depth} cm · {room.items?.length || 0} items
                  </div>
                  <GlowButton size="sm" variant="ghost" onClick={() => onNavigate('designer')} style={{ width:'100%', justifyContent:'center' }}>
                    Open →
                  </GlowButton>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
