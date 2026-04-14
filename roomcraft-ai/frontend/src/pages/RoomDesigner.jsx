import { useState, useCallback } from 'react'
import { T, DEFAULT_ROOM } from '../utils/constants.js'
import { fitScore, uid } from '../utils/dimensionUtils.js'
import { alignToNearestWall, placeCentre } from '../utils/placementUtils.js'
import { useRoom } from '../hooks/useRoom.js'
import { useKeyboard } from '../hooks/useKeyboard.js'
import { productService } from '../services/productService.js'
import { useApp } from '../context/AppContext.jsx'

import Sidebar from '../components/Sidebar.jsx'
import Toolbar from '../components/Toolbar.jsx'
import PropertiesPanel from '../components/PropertiesPanel.jsx'
import FitScore from '../components/FitScore.jsx'
import Room2D from '../three/Room2D.jsx'
import Room3D from '../three/Room3D.jsx'
import GlowButton from '../components/ui/GlowButton.jsx'
import Badge from '../components/ui/Badge.jsx'

export default function RoomDesigner({ onNavigate, user }) {
  const { showToast, saveRoom } = useApp()

  // ── Room state ─────────────────────────────────────────────────────────────
  const {
    room, updateRoom,
    items, addItem, removeItem, rotateItem, moveItem, replaceItems,
    selected, setSelected,
    dragging,
    onItemMouseDown, onMouseMove, onMouseUp,
    undo, canvasRef,
  } = useRoom(DEFAULT_ROOM)

  // ── UI state ───────────────────────────────────────────────────────────────
  const [view,  setView]  = useState('2d')
  const [panel, setPanel] = useState('furniture')

  // Amazon state
  const [amazon, setAmazon] = useState({ url:'', loading:false, result:null, error:'' })
  const setAm = (patch) => setAmazon(a => ({ ...a, ...patch }))

  // AI state
  const [ai, setAi] = useState({ loading:false, autoLoading:false, suggestions:null, error:'' })
  const setAI = (patch) => setAi(a => ({ ...a, ...patch }))

  // ── Keyboard shortcuts ─────────────────────────────────────────────────────
  useKeyboard({ moveItem, rotateItem, removeItem: () => removeItem(), undo }, selected)

  // ── Handlers ───────────────────────────────────────────────────────────────
  const selectedItem = items.find(i => i.uid === selected) || null

  const handleAlignWall = () => {
    if (!selectedItem) return
    const aligned = alignToNearestWall(selectedItem, room)
    replaceItems(items.map(i => i.uid === selected ? { ...aligned, uid:i.uid } : i))
    showToast('📐 Snapped to nearest wall', 'info')
  }

  const handleCentre = () => {
    if (!selectedItem) return
    const centred = placeCentre(selectedItem, room)
    replaceItems(items.map(i => i.uid === selected ? { ...centred, uid:i.uid } : i))
    showToast('⊙ Centred in room', 'info')
  }

  // Amazon parsing
  const handleParseAmazon = async () => {
    if (!amazon.url.trim()) return
    setAm({ loading:true, result:null, error:'' })
    try {
      const result = await productService.parseAmazonUrl(amazon.url)
      setAm({ loading:false, result })
      showToast('✅ Product extracted! Click "Add to Room".', 'success')
    } catch (e) {
      setAm({ loading:false, error:'Could not extract product. Try a different URL.' })
      showToast('❌ Failed to parse Amazon URL', 'error')
    }
  }

  const handleAddAmazon = () => {
    if (!amazon.result) return
    const r = amazon.result
    const item = {
      id:       'amazon_' + uid(),
      name:      r.name,
      emoji:     r.emoji || '📦',
      w:         Number(r.width)  || 100,
      d:         Number(r.depth)  || 80,
      h:         Number(r.height) || 75,
      color:     r.color || '#6b7280',
      category:  r.category || 'other',
      isAmazon:  true,
    }
    addItem(item)
    setAm({ url:'', result:null, error:'' })
    showToast(`${item.emoji} "${item.name}" added!`, 'success')
  }

  // AI suggestions
  const handleGetSuggestions = async () => {
    setAI({ loading:true, error:'', suggestions:null })
    try {
      const suggestions = await productService.getSuggestions({ roomType: user?.roomType, style: user?.style, room, items })
      setAI({ loading:false, suggestions })
    } catch {
      setAI({ loading:false, error:'AI suggestion failed. Please try again.' })
      showToast('❌ AI request failed', 'error')
    }
  }

  const handleAutoLayout = async () => {
    setAI(a => ({ ...a, autoLoading:true, error:'' }))
    try {
      const layout = await productService.autoLayout({ roomType: user?.roomType, style: user?.style, room })
      replaceItems(layout)
      showToast('🪄 AI layout applied!', 'success')
    } catch {
      setAI(a => ({ ...a, autoLoading:false, error:'Auto-layout failed. Please try again.' }))
      showToast('❌ Auto-layout failed', 'error')
    }
    setAI(a => ({ ...a, autoLoading:false }))
  }

  // Save
  const handleSave = () => {
    saveRoom({ id: uid(), name: user?.houseName || 'My Room', roomType: user?.roomType || 'Room', room, items })
  }

  const score = fitScore(room, items)

  return (
    <div
      style={{ height:'100vh', background:T.bg, fontFamily:"'Sora',sans-serif", color:T.text, display:'flex', flexDirection:'column', overflow:'hidden' }}
      onMouseMove={onMouseMove}
      onMouseUp={onMouseUp}
    >
      {/* ── Top Bar ── */}
      <header style={{ padding:'10px 20px', background:T.surface, borderBottom:`1px solid ${T.border}`, display:'flex', alignItems:'center', gap:14, flexShrink:0, zIndex:20 }}>
        {/* Logo */}
        <div style={{ display:'flex', alignItems:'center', gap:8, cursor:'pointer', marginRight:4 }} onClick={() => onNavigate?.('landing')}>
          <div style={{ width:32, height:32, borderRadius:9, background:`linear-gradient(135deg,${T.accent},#8b5cf6)`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:16 }}>🏠</div>
          <span style={{ fontWeight:800, fontSize:16, letterSpacing:'-0.03em' }}>RoomCraft <span style={{ color:T.accent }}>AI</span></span>
        </div>

        {user && <Badge color={T.muted}>{user.houseName || 'My Home'}</Badge>}
        {user && <Badge color={T.muted}>{user.roomType || 'Room'}</Badge>}

        <div style={{ flex:1 }} />

        <FitScore score={score} />

        <GlowButton size="sm" variant="ghost" onClick={undo}>↩ Undo</GlowButton>
        <GlowButton size="sm" variant="ghost" onClick={() => onNavigate?.('dashboard')}>Dashboard</GlowButton>
        <GlowButton size="sm" onClick={handleSave}>💾 Save</GlowButton>
      </header>

      {/* ── Body ── */}
      <div style={{ flex:1, display:'flex', overflow:'hidden' }}>

        {/* Left sidebar */}
        <Sidebar
          panel={panel} onPanel={setPanel}
          onAddFurniture={(f) => { addItem(f); showToast(`${f.emoji} ${f.name} added!`, 'success') }}
          room={room} onRoomChange={updateRoom}
          amazonState={amazon} onAmazonChange={setAm} onParseAmazon={handleParseAmazon} onAddAmazon={handleAddAmazon}
          aiState={ai} onGetSuggestions={handleGetSuggestions} onAutoLayout={handleAutoLayout}
          score={score} items={items}
        />

        {/* Canvas area */}
        <div style={{ flex:1, display:'flex', flexDirection:'column', overflow:'hidden', minWidth:0 }}>
          <Toolbar
            selectedItem={selectedItem}
            onRotate={() => rotateItem()}
            onRemove={() => removeItem()}
            onAlignWall={handleAlignWall}
            onCentre={handleCentre}
            view={view} onViewChange={setView}
          />

          {view === '2d' ? (
            <Room2D
              room={room} items={items} selected={selected} dragging={dragging}
              canvasRef={canvasRef}
              onItemMouseDown={onItemMouseDown}
              onCanvasClick={() => setSelected(null)}
            />
          ) : (
            <Room3D room={room} items={items} selected={selected} />
          )}
        </div>

        {/* Right properties panel (only when item selected) */}
        {selectedItem && (
          <PropertiesPanel
            item={selectedItem}
            onRotate={() => rotateItem()}
            onRemove={() => removeItem()}
          />
        )}
      </div>
    </div>
  )
}
