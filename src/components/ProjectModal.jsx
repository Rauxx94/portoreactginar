import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { THEME } from '../data/portfolioData'

export function ProjectModal({ project, onClose }) {
  const [activeIdx, setActiveIdx] = useState(0)

  useEffect(() => {
    if (!project) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [project, onClose])

  if (!project) return null

  const mediaList =
    project.gallery && project.gallery.length > 0
      ? project.gallery
      : [
          ...(project.videoSrc
            ? [{ type: 'video', src: project.videoSrc, caption: 'Showreel Preview' }]
            : []),
          {
            type: 'image',
            src: project.thumbnail,
            caption: 'Main Preview',
          },
        ]

  const currentMedia = mediaList[activeIdx] || mediaList[0]

  return (
    <AnimatePresence>
      <motion.div
        className="project-modal-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
      >
        <motion.div
          className="project-modal-card"
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.97 }}
          transition={{ duration: 0.35, ease: THEME.transitions.smooth }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Left Pane: Project Explanation */}
          <div className="project-modal-info">
            <div className="project-modal-topbar">
              <span className="section-index" style={{ marginBottom: 0 }}>
                {project.index} / {project.category}
              </span>
              <span className="font-mono" style={{ fontSize: '11px', color: THEME.colors.inkMuted }}>
                {project.year}
              </span>
            </div>

            <div>
              <span
                className="font-mono"
                style={{
                  fontSize: '11px',
                  color: THEME.colors.accent,
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                  display: 'block',
                  marginBottom: '8px',
                }}
              >
                {project.status}
              </span>
              <h2 className="project-modal-title">{project.title}</h2>
            </div>

            <p className="project-modal-desc">{project.desc}</p>

            {project.highlights && project.highlights.length > 0 && (
              <ul className="project-modal-highlights">
                {project.highlights.map((point, idx) => (
                  <li key={idx}>{point}</li>
                ))}
              </ul>
            )}

            <div className="project-modal-stack-wrap">
              <span
                className="font-mono"
                style={{
                  fontSize: '10.5px',
                  color: THEME.colors.inkMuted,
                  textTransform: 'uppercase',
                  display: 'block',
                  marginBottom: '8px',
                }}
              >
                Tech &amp; Tools
              </span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {project.stack.map((tech) => (
                  <span key={tech} className="project-modal-pill">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Pane: Highlight Photo / Video Showreels */}
          <div className="project-modal-media-pane">
            <div className="project-modal-media-header">
              <span className="font-mono" style={{ fontSize: '11px', color: THEME.colors.inkMuted }}>
                HIGHLIGHT {String(activeIdx + 1).padStart(2, '0')} / {String(mediaList.length).padStart(2, '0')} —{' '}
                {currentMedia?.caption || 'Preview'}
              </span>
              <button type="button" className="project-modal-close" onClick={onClose}>
                CLOSE [ESC]
              </button>
            </div>

            <div className="project-modal-stage">
              {currentMedia?.type === 'video' ? (
                <video
                  key={currentMedia.src}
                  src={currentMedia.src}
                  controls
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                />
              ) : (
                <img key={currentMedia?.src} src={currentMedia?.src} alt={currentMedia?.caption || project.title} />
              )}
            </div>

            <div className="project-modal-thumbs">
              {mediaList.map((item, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`project-modal-thumb ${idx === activeIdx ? 'active' : ''}`}
                >
                  {item.type === 'video' ? (
                    <div className="project-modal-thumb-video">▶ VIDEO</div>
                  ) : (
                    <img src={item.src} alt={item.caption || `Highlight ${idx + 1}`} />
                  )}
                  <span className="project-modal-thumb-label">
                    {String(idx + 1).padStart(2, '0')} · {item.caption || (item.type === 'video' ? 'Reel' : 'Photo')}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
