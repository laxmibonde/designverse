import { T } from '../utils/constants.js'
import GlowButton from './ui/GlowButton.jsx'
import Spinner from './ui/Spinner.jsx'

/**
 * Standalone Amazon link input widget.
 * Can be embedded anywhere or used in a modal.
 */
export default function AmazonLinkInput({ url, onChange, onParse, loading, result, onAdd, error }) {
  return (
    <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
      <div style={{ display:'flex', gap:10 }}>
        <input
          type="text"
          placeholder="https://amazon.com/dp/B0..."
          value={url}
          onChange={e => onChange(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && onParse()}
          style={{ flex:1 }}
        />
        <GlowButton onClick={onParse} disabled={loading || !url.trim()}>
          {loading ? <Spinner size={16} /> : '🔍'}
        </GlowButton>
      </div>

      {error && <p style={{ color:T.red, fontSize:13 }}>{error}</p>}

      {result && (
        <div style={{ background:T.card, border:`1px solid ${T.green}44`, borderRadius:14, padding:18, display:'flex', alignItems:'center', gap:16 }}>
          <span style={{ fontSize:32 }}>{result.emoji || '📦'}</span>
          <div style={{ flex:1 }}>
            <div style={{ fontWeight:700, fontSize:14 }}>{result.name}</div>
            <div style={{ fontSize:12, color:T.muted, marginTop:2 }}>{result.width}W × {result.depth}D × {result.height}H cm</div>
          </div>
          <GlowButton variant="gold" size="sm" onClick={onAdd}>Add →</GlowButton>
        </div>
      )}
    </div>
  )
}
