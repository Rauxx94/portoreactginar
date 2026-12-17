import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'

export function MinimalCursor() {
  const [label, setLabel] = useState('')
  const [visible, setVisible] = useState(false)
  const [enabled] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches
  )

  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)

  const springX = useSpring(cursorX, { stiffness: 450, damping: 32, mass: 0.4 })
  const springY = useSpring(cursorY, { stiffness: 450, damping: 32, mass: 0.4 })

  useEffect(() => {
    if (!enabled) return

    const onMove = (e) => {
      cursorX.set(e.clientX)
      cursorY.set(e.clientY)
      setVisible(true)

      const target = e.target?.closest?.('[data-cursor]')
      setLabel(target ? target.getAttribute('data-cursor') || '' : '')
    }

    const onLeave = () => setVisible(false)

    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
    }
  }, [enabled, cursorX, cursorY])

  if (!enabled || !visible) return null

  return (
    <motion.div
      aria-hidden="true"
      className={`minimal-cursor ${label ? 'has-label' : ''}`}
      style={{
        x: springX,
        y: springY,
      }}
    >
      {label && <span>{label}</span>}
    </motion.div>
  )
}
