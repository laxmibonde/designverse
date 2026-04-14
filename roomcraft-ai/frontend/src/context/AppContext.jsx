import { createContext, useContext, useState, useCallback } from 'react'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [user, setUser]   = useState(null)
  const [rooms, setRooms] = useState([])
  const [toast, setToast] = useState(null)

  const showToast = useCallback((msg, type = 'info', duration = 3000) => {
    setToast({ msg, type, id: Date.now() })
    setTimeout(() => setToast(null), duration)
  }, [])

  const saveRoom = useCallback((room) => {
    setRooms(prev => {
      const exists = prev.find(r => r.id === room.id)
      return exists ? prev.map(r => r.id === room.id ? room : r) : [...prev, room]
    })
    showToast('✅ Design saved!', 'success')
  }, [showToast])

  return (
    <AppContext.Provider value={{ user, setUser, rooms, setRooms, saveRoom, toast, showToast }}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
