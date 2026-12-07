import { useEffect, useRef, useState } from 'react'
import { NAV_ITEMS } from '../data/portfolioData'

export function TopNav({ onNavigate }) {
  const [isOpen, setIsOpen] = useState(false)

  const handleNav = (target) => {
    onNavigate(target)
    setIsOpen(false)
  }

  return (
    <header className="top-nav">
      <div className="container-editorial top-nav-inner">
        <a
          href="#home"
          className="nav-brand"
          onClick={(e) => {
            e.preventDefault()
            handleNav('home')
          }}
        >
          <span className="nav-dot" />
          <span>GINARTRIADI AFFANDI</span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <button key={item.target} className="nav-link" onClick={() => handleNav(item.target)}>
              {item.label}
            </button>
          ))}
        </nav>

        <button
          className="nav-mobile-toggle"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
        >
          {isOpen ? 'Close' : 'Menu'}
        </button>
      </div>

      <div className={`nav-mobile-drawer ${isOpen ? 'open' : ''}`}>
        {NAV_ITEMS.map((item) => (
          <button
            key={item.target}
            className="nav-link"
            style={{ textAlign: 'left' }}
            onClick={() => handleNav(item.target)}
          >
            {item.label}
          </button>
        ))}
      </div>
    </header>
  )
}

const INITIAL_VOLUME = 0.4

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

    const startOnFirstInteraction = () => {
      if (audioRef.current?.paused) {
        audioRef.current
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => {})
      }
      window.removeEventListener('click', startOnFirstInteraction)
      window.removeEventListener('keydown', startOnFirstInteraction)
      window.removeEventListener('touchstart', startOnFirstInteraction)
    }

    audio.play().then(
      () => setIsPlaying(true),
      () => {
        window.addEventListener('click', startOnFirstInteraction)
        window.addEventListener('keydown', startOnFirstInteraction)
        window.addEventListener('touchstart', startOnFirstInteraction)
      }
    )

    return () => {
      window.removeEventListener('click', startOnFirstInteraction)
      window.removeEventListener('keydown', startOnFirstInteraction)
      window.removeEventListener('touchstart', startOnFirstInteraction)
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
      <button
        onClick={togglePlay}
        className="audio-btn"
        title={isPlaying ? 'Pause' : 'Play'}
      >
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
          style={{ width: '48px', height: '2px', accentColor: '#dff94d', cursor: 'pointer' }}
          title="Volume"
        />
      </div>

      <button onClick={toggleMute} className="audio-btn" title={isMuted ? 'Unmute' : 'Mute'}>
        {isMuted ? 'M' : 'V'}
      </button>
    </aside>
  )
}
