import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { NAV_ITEMS, THEME } from '../data/portfolioData'

export function TopNav({ onNavigate, onOpenAdmin }) {
  const [isOpen, setIsOpen] = useState(false)

  const handleNav = (target) => {
    onNavigate(target)
    setIsOpen(false)
  }

  return (
    <header className="jonson-nav" aria-label="Primary navigation">
      <div className="container-editorial jonson-nav-inner">
        <a
          href="#home"
          className="jonson-brand"
          style={{ display: 'inline-flex', alignItems: 'center', gap: '10px' }}
          onClick={(e) => {
            e.preventDefault()
            handleNav('home')
          }}
        >
          <img src="/favicon.svg" alt="" width="24" height="24" style={{ display: 'block' }} />
          <span>Ginar.</span>
        </a>

        <nav className="jonson-nav-links" aria-label="Primary links">
          <button type="button" className="jonson-nav-link active" onClick={() => handleNav('home')}>
            Home
          </button>
          {NAV_ITEMS.map((item) => (
            <button
              key={item.target}
              type="button"
              className="jonson-nav-link"
              onClick={() => handleNav(item.target)}
            >
              {item.label}
            </button>
          ))}
          {onOpenAdmin && (
            <button type="button" className="jonson-nav-link" onClick={onOpenAdmin}>
              Admin
            </button>
          )}
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <button type="button" className="jonson-talk-btn" onClick={() => handleNav('contact')}>
            <span>Let&apos;s Talk</span>
            <span aria-hidden="true">→</span>
          </button>
          <button
            type="button"
            className="jonson-mobile-btn"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-expanded={isOpen}
          >
            {isOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.nav
            className="jonson-mobile-drawer"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: THEME.transitions.smooth }}
          >
            <button type="button" className="jonson-nav-link" onClick={() => handleNav('home')}>
              Home
            </button>
            {NAV_ITEMS.map((item) => (
              <button
                key={item.target}
                type="button"
                className="jonson-nav-link"
                onClick={() => handleNav(item.target)}
              >
                {item.label}
              </button>
            ))}
            {onOpenAdmin && (
              <button
                type="button"
                className="jonson-nav-link"
                onClick={() => {
                  setIsOpen(false)
                  onOpenAdmin()
                }}
              >
                Admin ⚙
              </button>
            )}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}

const INITIAL_VOLUME = 0.2

export function FloatingMusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [volume, setVolume] = useState(INITIAL_VOLUME)
  const [isMuted, setIsMuted] = useState(false)
  const audioRef = useRef(null)

  useEffect(() => {
    const audio = new Audio('/bgm.mp3')
    audio.loop = true
    audio.volume = INITIAL_VOLUME
    audioRef.current = audio

    const interactionEvents = ['pointerdown', 'keydown', 'touchstart', 'wheel']

    const removeListeners = () => {
      interactionEvents.forEach((evt) => window.removeEventListener(evt, startOnFirstInteraction))
    }

    const startOnFirstInteraction = () => {
      if (audioRef.current?.paused) {
        audioRef.current
          .play()
          .then(() => {
            setIsPlaying(true)
            removeListeners()
          })
          .catch(() => {})
      } else {
        removeListeners()
      }
    }

    audio.play().then(
      () => setIsPlaying(true),
      () => {
        interactionEvents.forEach((evt) =>
          window.addEventListener(evt, startOnFirstInteraction, { passive: true })
        )
      }
    )

    return () => {
      removeListeners()
      audio.pause()
      audio.src = ''
    }
  }, [])

  const togglePlay = () => {
    if (!audioRef.current) return
    if (isPlaying) {
      audioRef.current.pause()
      setIsPlaying(false)
    } else {
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch((err) => console.warn('Playback error:', err))
    }
  }

  const handleVolumeChange = (newVol) => {
    const clamped = Math.max(0, Math.min(1, newVol))
    setVolume(clamped)
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : clamped
    }
    if (isMuted && clamped > 0) setIsMuted(false)
  }

  const toggleMute = () => {
    if (!audioRef.current) return
    const nextMuted = !isMuted
    audioRef.current.volume = nextMuted ? 0 : volume
    setIsMuted(nextMuted)
  }

  return (
    <aside className="audio-pill" aria-label="Background audio controller">
      <button onClick={togglePlay} className="audio-btn" title={isPlaying ? 'Pause' : 'Play'}>
        {isPlaying ? 'II' : '▶'}
      </button>

      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <span style={{ textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          {isPlaying ? 'Audio On' : 'Audio Off'}
        </span>
        {isPlaying && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '2px', height: '11px' }}>
            <div className="sound-bar anim-wave-1" />
            <div className="sound-bar anim-wave-2" />
            <div className="sound-bar anim-wave-3" />
          </div>
        )}
      </div>

      <div className="audio-slider-wrap" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
        <input
          type="range"
          min="0"
          max="1"
          step="0.05"
          value={isMuted ? 0 : volume}
          onChange={(e) => handleVolumeChange(parseFloat(e.target.value))}
          style={{ width: '48px', height: '2px', accentColor: '#f7f5f0', cursor: 'pointer' }}
          title="Volume"
        />
      </div>

      <button onClick={toggleMute} className="audio-btn" title={isMuted ? 'Unmute' : 'Mute'}>
        {isMuted ? 'M' : 'V'}
      </button>
    </aside>
  )
}
