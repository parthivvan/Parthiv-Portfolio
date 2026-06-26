import { useEffect, useState } from 'react'

export function MouseGlow() {
  const [pos, setPos] = useState({ x: -400, y: -400 })
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') return
    // Only show on desktop-like screens
    const mql = window.matchMedia('(pointer: fine) and (min-width: 768px)')
    setVisible(mql.matches)
    const handleChange = (e: MediaQueryListEvent) => setVisible(e.matches)
    mql.addEventListener('change', handleChange)

    const handleMove = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY })
    window.addEventListener('mousemove', handleMove, { passive: true })

    return () => {
      window.removeEventListener('mousemove', handleMove)
      mql.removeEventListener('change', handleChange)
    }
  }, [])

  if (!visible) return null
  return <div className="mouse-glow" style={{ left: pos.x, top: pos.y, opacity: pos.x < 0 ? 0 : 1 }} />
}
