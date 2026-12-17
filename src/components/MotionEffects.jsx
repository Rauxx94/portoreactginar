import { useEffect, useRef } from 'react'
import { motion, useScroll, useSpring, useVelocity } from 'motion/react'
import { THEME } from '../data/portfolioData'

export function ScrollProgressLine() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  })

  return <motion.div className="scroll-progress-line" style={{ scaleX }} />
}

function useAnimationFrame(callback) {
  const callbackRef = useRef(callback)

  useEffect(() => {
    callbackRef.current = callback
  }, [callback])

  useEffect(() => {
    let requestId = null
    let previousTime = null

    function loop(time) {
      if (previousTime !== null) {
        callbackRef.current(time, time - previousTime)
      }
      previousTime = time
      requestId = requestAnimationFrame(loop)
    }

    requestId = requestAnimationFrame(loop)
    return () => {
      if (requestId) cancelAnimationFrame(requestId)
    }
  }, [])
}

export function Marquee({
  className = '',
  reverse = false,
  pauseOnHover = false,
  children,
  speed = 42,
  repeat = 4,
  style,
  ...props
}) {
  const contentRef = useRef(null)
  const blockRef = useRef(null)
  const animX = useRef(0)
  const isPaused = useRef(false)
  const { scrollY } = useScroll()
  const scrollVelocity = useVelocity(scrollY)

  useAnimationFrame((_, delta) => {
    if (!contentRef.current || !blockRef.current) return
    if (pauseOnHover && isPaused.current) return

    const loopDistance = blockRef.current.offsetWidth + 16
    const velocityBoost = Math.min(Math.abs(scrollVelocity.get()) * 0.08, 120)
    const dx = ((speed + velocityBoost) * delta) / 1000
    animX.current += reverse ? dx : -dx

    if (Math.abs(animX.current) >= loopDistance) {
      animX.current %= loopDistance
    }

    contentRef.current.style.transform = `translateX(${animX.current}px)`
  })

  return (
    <div
      {...props}
      className={className}
      onMouseEnter={() => {
        if (pauseOnHover) isPaused.current = true
      }}
      onMouseLeave={() => {
        if (pauseOnHover) isPaused.current = false
      }}
      style={{
        display: 'flex',
        flexDirection: 'row',
        flexWrap: 'nowrap',
        overflow: 'hidden',
        width: '100%',
        userSelect: 'none',
        ...style,
      }}
    >
      <div
        ref={contentRef}
        style={{
          display: 'flex',
          flexDirection: 'row',
          flexWrap: 'nowrap',
          gap: '16px',
          width: 'max-content',
          willChange: 'transform',
        }}
      >
        {Array.from({ length: repeat }).map((_, i) => (
          <div
            key={i}
            ref={i === 0 ? blockRef : null}
            style={{
              display: 'flex',
              flexDirection: 'row',
              flexWrap: 'nowrap',
              gap: '16px',
              flexShrink: 0,
            }}
          >
            {children}
          </div>
        ))}
      </div>
    </div>
  )
}

export function WordReveal({ text, style, className, delay = 0, stagger = 0.05 }) {
  const words = text.match(/[\p{L}\p{N}]+[^\s\p{L}\p{N}]?|[^\s]/gu) || []

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: stagger, delayChildren: delay },
    },
  }

  const childVariants = {
    hidden: { opacity: 0, y: '100%', rotate: 2 },
    visible: {
      opacity: 1,
      y: '0%',
      rotate: 0,
      transition: { duration: 0.65, ease: THEME.transitions.smooth },
    },
  }

  return (
    <motion.span
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className={className}
      style={{ display: 'inline-flex', flexWrap: 'wrap', ...style }}
    >
      {words.map((word, index) => (
        <span key={index} style={{ display: 'inline-block', overflow: 'hidden', marginRight: '0.24em' }}>
          <motion.span variants={childVariants} style={{ display: 'inline-block' }}>
            {word}
          </motion.span>
        </span>
      ))}
    </motion.span>
  )
}

export function HeadingReveal({ text, className = 'section-heading' }) {
  const words = text.split(' ')

  return (
    <motion.h2
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-40px' }}
      transition={{ staggerChildren: 0.06 }}
    >
      {words.map((word, i) => (
        <span key={i} style={{ display: 'inline-block', overflow: 'hidden', marginRight: '0.25em' }}>
          <motion.span
            style={{ display: 'inline-block' }}
            variants={{
              hidden: { opacity: 0, y: '100%' },
              visible: {
                opacity: 1,
                y: '0%',
                transition: { duration: 0.55, ease: THEME.transitions.smooth },
              },
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </motion.h2>
  )
}
