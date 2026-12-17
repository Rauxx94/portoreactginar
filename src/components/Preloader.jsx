import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { THEME } from '../data/portfolioData'

const SEQUENCE = [
  { id: 'welcome', text: 'welcome', duration: 650, serif: false },
  { id: 'to', text: 'to', duration: 550, serif: false },
  { id: 'profile', text: 'my Profile', duration: 850, serif: true },
]

export function Preloader({ onComplete }) {
  const [stepIndex, setStepIndex] = useState(0)
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    if (!isVisible) return

    const current = SEQUENCE[stepIndex]
    const timer = setTimeout(() => {
      if (stepIndex < SEQUENCE.length - 1) {
        setStepIndex((i) => i + 1)
      } else {
        setIsVisible(false)
        onComplete?.()
      }
    }, current.duration)

    return () => clearTimeout(timer)
  }, [stepIndex, isVisible, onComplete])

  const currentStep = SEQUENCE[stepIndex]

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="preloader-curtain"
          initial={{ opacity: 1, y: 0 }}
          exit={{ y: '-100%', opacity: 0.95 }}
          transition={{ duration: 0.7, ease: THEME.transitions.smooth }}
          aria-hidden="true"
        >
          <div className="netflix-intro-shell">
            <div className="preloader-top">
              <span className="font-mono">G.A — PORTFOLIO</span>
              <span className="font-mono">2026</span>
            </div>

            <div className="netflix-intro-stage">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep.id}
                  className="netflix-intro-word"
                  initial={{ opacity: 0, scale: 0.84, filter: 'blur(8px)' }}
                  animate={{ opacity: 1, scale: 1.04, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, scale: 1.22, filter: 'blur(6px)' }}
                  transition={{ duration: 0.36, ease: THEME.transitions.smooth }}
                >
                  {currentStep.serif ? (
                    <>
                      <span>my </span>
                      <em className="font-serif" style={{ fontWeight: 400 }}>
                        Profile
                      </em>
                    </>
                  ) : (
                    currentStep.text
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="preloader-bottom">
              <span className="font-mono" style={{ opacity: 0.55 }}>
                0{stepIndex + 1} / 0{SEQUENCE.length}
              </span>
              <button
                type="button"
                className="netflix-skip-btn font-mono"
                onClick={() => {
                  setIsVisible(false)
                  onComplete?.()
                }}
              >
                SKIP →
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
