import { useRef, useState } from 'react'
import { motion } from 'motion/react'
import { THEME } from '../data/portfolioData'

export function VolunteersFadeGallery({ gallery }) {
  return (
    <div className="volunteers-grid">
      {gallery.map((item, idx) => (
        <motion.article
          key={item.id || idx}
          className="volunteer-card"
          initial={{ opacity: 0, y: 36, scale: 0.92 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{
            duration: 0.55,
            delay: idx * 0.12,
            ease: THEME.transitions.smooth,
          }}
        >
          <div className="volunteer-media">
            <img src={item.thumb_src} alt={item.title} />
          </div>
          <div className="volunteer-body">
            <div className="volunteer-meta font-mono">
              <span>{item.role}</span>
              <span>{item.year}</span>
            </div>
            <h3 className="volunteer-title">{item.title}</h3>
            <p className="volunteer-org">{item.org}</p>
          </div>
        </motion.article>
      ))}
    </div>
  )
}

export function VideoShowcaseCard({ project, index, onSelect }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 28, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-40px' }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: THEME.transitions.smooth }}
      className="project-card"
      onClick={() => onSelect?.(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onSelect?.(project)
        }
      }}
    >
      <div className="project-media">
        {project.videoSrc ? (
          <video
            src={project.videoSrc}
            poster={project.thumbnail}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
          />
        ) : (
          <img
            src={project.thumbnail}
            alt={project.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
        )}
      </div>

      <div className="project-meta">
        <span>
          {project.index} / {project.category}
        </span>
        <span>
          {project.status} · {project.year}
        </span>
      </div>

      <div className="project-title-row">
        <h3 className="project-title">{project.title}</h3>
        <span className="project-arrow" aria-hidden="true">
          ↗
        </span>
      </div>

      <p className="project-desc">{project.desc}</p>
      <div className="project-stack">{project.stack.join(' · ')}</div>
    </motion.article>
  )
}

const GRID_SPACING_X = 324
const GRID_SPACING_Y = 228
const GRID_COLS = 4
const GRID_ROWS = 3

const wrap = (val, min, max) => {
  const range = max - min
  return ((((val - min) % range) + range) % range) + min
}

const getPointerPos = (e) => ({
  x: e.clientX ?? e.touches?.[0]?.clientX ?? 0,
  y: e.clientY ?? e.touches?.[0]?.clientY ?? 0,
})

export function InfiniteDraggableGrid({ gallery }) {
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const startPos = useRef({ x: 0, y: 0 })
  const lastOffset = useRef({ x: 0, y: 0 })

  const handleStart = (e) => {
    setIsDragging(true)
    startPos.current = getPointerPos(e)
    lastOffset.current = offset
  }

  const handleMove = (e) => {
    if (!isDragging) return
    const pos = getPointerPos(e)
    setOffset({
      x: lastOffset.current.x + (pos.x - startPos.current.x),
      y: lastOffset.current.y + (pos.y - startPos.current.y),
    })
  }

  const handleEnd = () => setIsDragging(false)

  return (
    <div
      className="contact-sheet"
      data-cursor="DRAG"
      onMouseDown={handleStart}
      onMouseMove={handleMove}
      onMouseUp={handleEnd}
      onMouseLeave={handleEnd}
      onTouchStart={handleStart}
      onTouchMove={handleMove}
      onTouchEnd={handleEnd}
      style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'radial-gradient(rgba(20, 20, 19, 0.16) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          backgroundPosition: `${offset.x}px ${offset.y}px`,
          pointerEvents: 'none',
        }}
      />

      <div className="contact-sheet-badge">Contact Sheet — Drag to Explore</div>

      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        {Array.from({ length: GRID_COLS * GRID_ROWS * 2 }).map((_, i) => {
          const item = gallery[i % gallery.length]
          const baseCol = i % GRID_COLS
          const baseRow = Math.floor(i / GRID_COLS) % GRID_ROWS

          const x = wrap(baseCol * GRID_SPACING_X + offset.x, -GRID_SPACING_X, GRID_COLS * GRID_SPACING_X)
          const y = wrap(baseRow * GRID_SPACING_Y + offset.y, -GRID_SPACING_Y, GRID_ROWS * GRID_SPACING_Y)

          return (
            <div
              key={i}
              className="contact-sheet-card"
              style={{
                left: `${x + 32}px`,
                top: `${y + 32}px`,
              }}
            >
              <div style={{ position: 'relative', width: '100%', height: '118px', overflow: 'hidden' }}>
                <img
                  src={item.thumb_src}
                  alt={item.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
              </div>

              <div style={{ padding: '10px 12px', display: 'flex', flexDirection: 'column', gap: '3px' }}>
                <span
                  className="font-mono"
                  style={{
                    fontSize: '9.5px',
                    color: THEME.colors.accent,
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                  }}
                >
                  {item.role} · {item.year}
                </span>
                <h4
                  style={{
                    fontSize: '14px',
                    fontWeight: '700',
                    color: THEME.colors.ink,
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {item.title}
                </h4>
                <p
                  style={{
                    fontSize: '11px',
                    color: THEME.colors.inkMuted,
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {item.org}
                </p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
