import { useState, useCallback, useRef } from 'react'
import { uid, clamp, effectiveDimensions } from '../utils/dimensionUtils.js'
import { snapToWall } from '../utils/collisionUtils.js'
import { DEFAULT_ROOM, CANVAS_SCALE } from '../utils/constants.js'

export function useRoom(initialRoom = DEFAULT_ROOM) {
  const [room, setRoom]           = useState(initialRoom)
  const [items, setItems]         = useState([])
  const [selected, setSelected]   = useState(null)
  const [dragging, setDragging]   = useState(null)
  const [dragOffset, setDragOffset] = useState({ x:0, y:0 })
  const [history, setHistory]     = useState([])
  const canvasRef                 = useRef(null)

  const snapshot = useCallback(() => {
    setHistory(h => [...h.slice(-19), JSON.stringify(items)])
  }, [items])

  const undo = useCallback(() => {
    setHistory(h => {
      if (!h.length) return h
      setItems(JSON.parse(h[h.length - 1]))
      return h.slice(0, -1)
    })
  }, [])

  const addItem = useCallback((template) => {
    snapshot()
    const item = {
      ...template,
      uid:      uid(),
      x:        Math.round(room.width  / 2 - template.w / 2),
      y:        Math.round(room.depth  / 2 - template.d / 2),
      rotation: 0,
      label:    template.name,
    }
    setItems(prev => [...prev, item])
    setSelected(item.uid)
    return item
  }, [room, snapshot])

  const removeItem = useCallback((targetUid) => {
    const id = targetUid ?? selected
    if (!id) return
    snapshot()
    setItems(prev => prev.filter(i => i.uid !== id))
    if (selected === id) setSelected(null)
  }, [selected, snapshot])

  const rotateItem = useCallback((targetUid) => {
    const id = targetUid ?? selected
    if (!id) return
    snapshot()
    setItems(prev => prev.map(i => i.uid === id ? { ...i, rotation:(i.rotation+90)%360 } : i))
  }, [selected, snapshot])

  const moveItem = useCallback((dx, dy) => {
    if (!selected) return
    setItems(prev => prev.map(i => {
      if (i.uid !== selected) return i
      const { w, d } = effectiveDimensions(i)
      return { ...i, x: clamp(i.x+dx, 0, room.width-w), y: clamp(i.y+dy, 0, room.depth-d) }
    }))
  }, [selected, room])

  const onItemMouseDown = useCallback((e, itemUid) => {
    e.stopPropagation()
    setSelected(itemUid)
    const rect = canvasRef.current?.getBoundingClientRect()
    if (!rect) return
    const item = items.find(i => i.uid === itemUid)
    setDragging(itemUid)
    setDragOffset({ x: e.clientX - rect.left - item.x * CANVAS_SCALE, y: e.clientY - rect.top - item.y * CANVAS_SCALE })
  }, [items])

  const onMouseMove = useCallback((e) => {
    if (!dragging) return
    const rect = canvasRef.current?.getBoundingClientRect()
    if (!rect) return
    const rawX = (e.clientX - rect.left - dragOffset.x) / CANVAS_SCALE
    const rawY = (e.clientY - rect.top  - dragOffset.y) / CANVAS_SCALE
    setItems(prev => prev.map(i => {
      if (i.uid !== dragging) return i
      const { w, d } = effectiveDimensions(i)
      return snapToWall({ ...i, x: clamp(Math.round(rawX), 0, room.width-w), y: clamp(Math.round(rawY), 0, room.depth-d) }, room)
    }))
  }, [dragging, dragOffset, room])

  const onMouseUp = useCallback(() => {
    if (dragging) snapshot()
    setDragging(null)
  }, [dragging, snapshot])

  const replaceItems = useCallback((newItems) => {
    snapshot()
    setItems(newItems.map(it => ({ ...it, uid: uid(), label: it.name, rotation: it.rotation ?? 0 })))
    setSelected(null)
  }, [snapshot])

  const updateRoom = useCallback((patch) => setRoom(r => ({ ...r, ...patch })), [])

  return {
    room, updateRoom,
    items, setItems, addItem, removeItem, rotateItem, moveItem, replaceItems,
    selected, setSelected,
    dragging,
    onItemMouseDown, onMouseMove, onMouseUp,
    undo, canvasRef,
  }
}
