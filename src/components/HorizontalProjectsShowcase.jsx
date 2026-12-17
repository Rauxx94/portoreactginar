import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { THEME } from '../data/portfolioData'

export function HorizontalProjectsShowcase({ projects, onSelect }) {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  // Slide horizontal track to the left while viewport is pinned
  const maxShiftPercent = Math.max(0, (projects.length - 2) * 24)
  const x = useTransform(scrollYProgress, [0, 1], ['0%', `-${maxShiftPercent}%`])
  const progressScale = useTransform(scrollYProgress, [0, 1], [0.08, 1])

  return (
    <div ref={containerRef} className="hscroll-sticky-outer">
      <div className="hscroll-sticky-viewport">
        <div className="container-editorial" style={{ width: '100%' }}>
          <div className="section-header-row" style={{ marginBottom: '28px' }}>
            <div>
              <span className="section-index">01 / Selected Works</span>
              <h2 className="section-heading">Featured Projects.</h2>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
              <span className="font-mono" style={{ fontSize: '11px', color: THEME.colors.inkMuted }}>
                SCROLL UNTUK MENGGESER KE KIRI · KLIK UNTUK DETAIL
              </span>
              <div className="hscroll-progress-track">
                <motion.div className="hscroll-progress-fill" style={{ scaleX: progressScale }} />
              </div>
            </div>
          </div>

          <div className="hscroll-stage">
            <motion.div className="hscroll-motion-track" style={{ x }}>
              {projects.map((project) => (
                <article
                  key={project.id}
                  className="hscroll-card"
                  data-cursor="VIEW ↗"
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
                      <img src={project.thumbnail} alt={project.title} />
                    )}
                  </div>

                  <div className="project-meta">
                    <span>
                      {project.index} / {project.category}
                    </span>
                    <span>{project.year}</span>
                  </div>

                  <div className="project-title-row">
                    <h3 className="project-title">{project.title}</h3>
                    <span className="project-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </div>

                  <p className="project-desc" style={{ flex: 1 }}>
                    {project.desc}
                  </p>

                  <div className="project-stack">{project.stack.join(' · ')}</div>
                </article>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}
