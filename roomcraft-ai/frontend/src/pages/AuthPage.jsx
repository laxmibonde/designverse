import { useState } from 'react'
import { T } from '../utils/constants.js'
import GlowButton from '../components/ui/GlowButton.jsx'

export default function AuthPage({ onNavigate, onAuth }) {
  const [mode, setMode]       = useState('login')
  const [form, setForm]       = useState({ name:'', email:'', password:'' })
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState(null)
  const set = (k, v) => setForm(f => ({ ...f, [k]:v }))

  const submit = async () => {
    setLoading(true); setError(null)
    try {
      // Mock auth — replace with authService calls
      await new Promise(r => setTimeout(r, 600))
      onAuth({ name: form.name || form.email.split('@')[0], email: form.email })
      onNavigate('onboarding')
    } catch (e) {
      setError(e.message || 'Authentication failed.')
    }
    setLoading(false)
  }

  return (
    <div style={{
      minHeight:'100vh', background:T.bg, display:'flex',
      alignItems:'center', justifyContent:'center',
      fontFamily:'inherit', color:T.text, padding:20,
    }}>
      <div style={{ width:420, background:T.surface, border:`1px solid ${T.border}`, borderRadius:24, padding:44, animation:'fadeIn 0.3s ease' }}>
        {/* Logo */}
        <div style={{ textAlign:'center', marginBottom:32 }}>
          <div style={{ fontSize:34, marginBottom:8 }}>🏠</div>
          <h2 style={{ fontWeight:800, fontSize:22, letterSpacing:'-0.02em' }}>RoomCraft <span style={{ color:T.accent }}>AI</span></h2>
          <p style={{ color:T.muted, fontSize:14, marginTop:4 }}>{mode === 'login' ? 'Welcome back' : 'Create your account'}</p>
        </div>

        {/* Mode toggle */}
        <div style={{ display:'flex', background:T.card, borderRadius:12, border:`1px solid ${T.border}`, overflow:'hidden', marginBottom:28 }}>
          {['login','signup'].map(m => (
            <button key={m} onClick={() => { setMode(m); setError(null) }}
              style={{
                flex:1, padding:'10px 0', border:'none', cursor:'pointer',
                fontFamily:'inherit', fontWeight:700, fontSize:13,
                background: mode===m ? T.accent : 'transparent',
                color: mode===m ? T.white : T.muted,
                transition:'all 0.2s',
              }}>
              {m === 'login' ? 'Log in' : 'Sign up'}
            </button>
          ))}
        </div>

        {/* Fields */}
        <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
          {mode === 'signup' && (
            <input type="text" placeholder="Your name" value={form.name} onChange={e => set('name', e.target.value)} />
          )}
          <input type="email" placeholder="Email address" value={form.email} onChange={e => set('email', e.target.value)} />
          <input type="password" placeholder="Password" value={form.password} onChange={e => set('password', e.target.value)}
            onKeyDown={e => e.key === 'Enter' && submit()} />
        </div>

        {error && (
          <div style={{ marginTop:14, padding:12, background:T.red+'11', border:`1px solid ${T.red}44`, borderRadius:10, fontSize:13, color:T.red }}>
            {error}
          </div>
        )}

        <GlowButton onClick={submit} disabled={loading || !form.email}
          style={{ width:'100%', justifyContent:'center', marginTop:22 }}>
          {loading ? '⏳ Please wait…' : mode === 'login' ? '→ Log In' : '→ Create Account'}
        </GlowButton>

        <p style={{ textAlign:'center', marginTop:20, fontSize:13, color:T.muted }}>
          Or{' '}
          <span onClick={() => onNavigate('onboarding')}
            style={{ color:T.accent, cursor:'pointer', fontWeight:600 }}>
            continue without an account
          </span>
        </p>
      </div>
    </div>
  )
}
