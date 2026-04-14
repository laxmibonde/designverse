import { useEffect } from 'react'

export function useKeyboard({ moveItem, rotateItem, removeItem, undo }, selected) {
  useEffect(() => {
    const handler = (e) => {
      if (['INPUT','TEXTAREA'].includes(document.activeElement?.tagName)) return
      const step = e.shiftKey ? 20 : 5
      if (selected) {
        if (e.key === 'ArrowLeft')  { e.preventDefault(); moveItem(-step, 0) }
        if (e.key === 'ArrowRight') { e.preventDefault(); moveItem( step, 0) }
        if (e.key === 'ArrowUp')    { e.preventDefault(); moveItem(0, -step) }
        if (e.key === 'ArrowDown')  { e.preventDefault(); moveItem(0,  step) }
        if (e.key === 'r' || e.key === 'R') rotateItem()
        if (e.key === 'Delete' || e.key === 'Backspace') removeItem()
      }
      if ((e.ctrlKey || e.metaKey) && e.key === 'z') { e.preventDefault(); undo() }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [selected, moveItem, rotateItem, removeItem, undo])
}
