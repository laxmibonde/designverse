import { T } from '../utils/constants.js'
import Navbar from '../components/Navbar.jsx'
import GlowButton from '../components/ui/GlowButton.jsx'
import Badge from '../components/ui/Badge.jsx'

const FEATURES = [
  { icon:'🏠', title:'3D Room Builder',       desc:'Input exact dimensions or draw your room. See it rendered in 3D instantly.' },
  { icon:'🛋️', title:'Furniture Library',     desc:'20+ furniture pieces. Drag, drop, rotate, and resize with pixel precision.' },
  { icon:'🔗', title:'Amazon Integration',    desc:'Paste any Amazon link — AI extracts real dimensions and places it in your room.' },
  { icon:'🤖', title:'AI Design Assistant',   desc:'Get tailored layout suggestions and auto-generate full room designs in one click.' },
  { icon:'📊', title:'Fit Score',             desc:'Live space-utilization scoring so you always know when a room feels balanced.' },
  { icon:'💾', title:'Save & Resume',         desc:'Save unlimited room designs and pick up exactly where you left off.' },
]

const STEPS = [
  { n:'01', title:'Create your room',   desc:'Enter dimensions or choose a preset. Customise wall and floor colors.' },
  { n:'02', title:'Add furniture',      desc:'Drag items from the library, or paste an Amazon URL to import any product.' },
  { n:'03', title:'Ask the AI',         desc:'Hit "Get Suggestions" for tips, or "Auto-Design" to fill the room automatically.' },
  { n:'04', title:'Buy with confidence',desc:'Know exactly how that sofa fits before you click Add to Cart.' },
]

export default function LandingPage({ onNavigate }) {
  return (
    <div style={{ minHeight:'100vh', background:T.bg, color:T.text, fontFamily:'inherit', overflowX:'hidden' }}>
      <Navbar onNavigate={onNavigate} />

      {/* ── Hero ── */}
      <section style={{ textAlign:'center', padding:'100px 24px 70px', position:'relative' }}>
        <div style={{
          position:'absolute', top:0, left:'50%', transform:'translateX(-50%)',
          width:700, height:500,
          background:`radial-gradient(ellipse, ${T.accentGlow} 0%, transparent 68%)`,
          pointerEvents:'none',
        }} />
        <div className="animate-fadeInUp" style={{ animationDelay:'0s' }}>
          <Badge color={T.gold}>🚀 AI-Powered Virtual Furniture Testing</Badge>
        </div>
        <h1 className="animate-fadeInUp" style={{
          fontSize:'clamp(38px,6vw,80px)', fontWeight:900,
          margin:'28px 0 18px', lineHeight:1.04, letterSpacing:'-0.04em',
          animationDelay:'0.1s',
        }}>
          See It In Your Room<br />
          <span style={{ color:T.accent }}>Before You Buy It.</span>
        </h1>
        <p className="animate-fadeInUp" style={{
          fontSize:'clamp(15px,2vw,20px)', color:T.muted,
          maxWidth:560, margin:'0 auto 44px', lineHeight:1.75,
          animationDelay:'0.2s',
        }}>
          Design your perfect space in real-time 3D. Test any furniture from Amazon.
          Make confident buying decisions — zero guesswork.
        </p>
        <div className="animate-fadeInUp" style={{ display:'flex', gap:14, justifyContent:'center', flexWrap:'wrap', animationDelay:'0.3s' }}>
          <GlowButton size="lg" onClick={() => onNavigate('onboarding')}>🚀 Start Designing Free</GlowButton>
          <GlowButton size="lg" variant="ghost" onClick={() => onNavigate('designer')}>View Demo</GlowButton>
        </div>

        {/* Mini preview card */}
        <div className="animate-fadeInUp" style={{
          marginTop:70, display:'inline-block',
          background:T.surface, border:`1px solid ${T.border}`,
          borderRadius:20, padding:20,
          boxShadow:'0 40px 100px #00000070',
          animationDelay:'0.4s',
        }}>
          <MiniPreview />
        </div>
      </section>

      {/* ── Features ── */}
      <section style={{ padding:'80px 24px', maxWidth:1100, margin:'0 auto' }}>
        <h2 style={{ textAlign:'center', fontSize:'clamp(26px,4vw,40px)', fontWeight:800, marginBottom:56, letterSpacing:'-0.025em' }}>
          Everything you need to design with confidence
        </h2>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(290px,1fr))', gap:22 }}>
          {FEATURES.map((f, i) => (
            <div key={f.title}
              style={{
                background:T.card, border:`1px solid ${T.border}`, borderRadius:18,
                padding:28, transition:'all 0.22s', animationDelay:`${i*0.05}s`,
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor=T.accent+'55'; e.currentTarget.style.transform='translateY(-5px)' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor=T.border; e.currentTarget.style.transform='translateY(0)' }}>
              <div style={{ fontSize:34, marginBottom:14 }}>{f.icon}</div>
              <h3 style={{ fontWeight:700, fontSize:17, marginBottom:8 }}>{f.title}</h3>
              <p style={{ color:T.muted, fontSize:14, lineHeight:1.65 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── How it works ── */}
      <section style={{ padding:'60px 24px 80px', maxWidth:900, margin:'0 auto' }}>
        <h2 style={{ textAlign:'center', fontSize:'clamp(24px,4vw,36px)', fontWeight:800, marginBottom:52, letterSpacing:'-0.025em' }}>
          How it works
        </h2>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))', gap:24 }}>
          {STEPS.map((s, i) => (
            <div key={s.n} style={{ textAlign:'center' }}>
              <div style={{
                width:52, height:52, borderRadius:14,
                background:`linear-gradient(135deg,${T.accent},#8b5cf6)`,
                display:'flex', alignItems:'center', justifyContent:'center',
                margin:'0 auto 16px', fontWeight:800, fontSize:15, color:T.white,
                boxShadow:`0 0 20px ${T.accentDim}`,
              }}>{s.n}</div>
              <h4 style={{ fontWeight:700, fontSize:15, marginBottom:8 }}>{s.title}</h4>
              <p style={{ color:T.muted, fontSize:13, lineHeight:1.65 }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ padding:'40px 24px 100px', textAlign:'center' }}>
        <div style={{
          background:`linear-gradient(135deg,${T.accent}1a,#8b5cf61a)`,
          border:`1px solid ${T.accent}33`, borderRadius:28,
          padding:'64px 40px', maxWidth:700, margin:'0 auto',
        }}>
          <h2 style={{ fontSize:'clamp(24px,4vw,40px)', fontWeight:800, marginBottom:16, letterSpacing:'-0.025em' }}>
            Ready to design your dream room?
          </h2>
          <p style={{ color:T.muted, marginBottom:36, fontSize:16 }}>No signup required. Free forever. Start in seconds.</p>
          <GlowButton size="lg" onClick={() => onNavigate('onboarding')}>🎨 Open Room Designer</GlowButton>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ borderTop:`1px solid ${T.border}`, padding:'28px 32px', textAlign:'center', color:T.muted, fontSize:13 }}>
        RoomCraft AI — Built with ❤️ and Three.js
      </footer>
    </div>
  )
}

function MiniPreview() {
  const items = [
    { x:20, y:35, w:85, h:40, color:'#6b7280', label:'Sofa' },
    { x:140,y:20, w:65, h:85, color:'#9ca3af', label:'Bed' },
    { x:30, y:105,w:55, h:32, color:'#92400e', label:'Table' },
  ]
  return (
    <div style={{ width:400, height:210, background:'#0d0d18', borderRadius:12, position:'relative', overflow:'hidden' }}>
      <div style={{ position:'absolute', inset:0, backgroundImage:'repeating-linear-gradient(90deg,#1a1a2a 0,#1a1a2a 1px,transparent 1px,transparent 40px),repeating-linear-gradient(0deg,#1a1a2a 0,#1a1a2a 1px,transparent 1px,transparent 40px)' }} />
      {items.map(it => (
        <div key={it.label} style={{
          position:'absolute', left:it.x+20, top:it.y+20, width:it.w, height:it.h,
          background:it.color, borderRadius:6, opacity:0.9,
          display:'flex', alignItems:'center', justifyContent:'center',
          color:'#fff', fontSize:11, fontWeight:700,
          boxShadow:'0 4px 12px #00000060',
        }}>{it.label}</div>
      ))}
      <div style={{
        position:'absolute', top:10, right:14,
        background:T.green+'22', border:`1px solid ${T.green}44`,
        borderRadius:8, padding:'4px 10px', fontSize:11, color:T.green, fontWeight:700,
      }}>Score: 82%</div>
    </div>
  )
}
