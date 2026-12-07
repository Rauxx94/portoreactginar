import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { THEME } from '../data/portfolioData'

export function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0)
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const start = performance.now()
    const duration = 1250
    let frameId = null

    function tick(now) {
      const elapsed = now - start
      const t = Math.min(elapsed / duration, 1)
      // Ease-out cubic for natural deceleration near 100%
      const eased = 1 - Math.pow(1 - t, 3)
      setProgress(Math.round(eased * 100))

      if (t < 1) {
        frameId = requestAnimationFrame(tick)
      } else {
        setTimeout(() => {
          setIsVisible(false)
          onComplete?.()
        }, 180)
      }
    }

    frameId = requestAnimationFrame(tick)
    return () => {
      if (frameId) cancelAnimationFrame(frameId)
    }
  }, [onComplete])

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="preloader-curtain"
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.75, ease: THEME.transitions.smooth }}
          aria-hidden="true"
        >
          <div className="preloader-inner">
            <div className="preloader-top">
              <span className="font-mono">PORTFOLIO — 2026</span>
              <span className="font-mono">KARAWANG, ID</span>
            </div>

            <div className="preloader-center">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: THEME.transitions.smooth }}
                className="preloader-name"
              >
                <span>Ginartriadi </span>
                <em className="font-serif" style={{ color: THEME.colors.accentLight }}>
                  Affandi
                </em>
              </motion.div>

              <div className="preloader-track">
                <div className="preloader-fill" style={{ width: `${progress}%` }} />
              </div>
            </div>

            <div className="preloader-bottom">
              <span className="font-mono" style={{ opacity: 0.6 }}>
                LOADING EXPERIENCE
              </span>
              <span className="font-mono preloader-counter">
                {String(progress).padStart(3, '0')}%
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
