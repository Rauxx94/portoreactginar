import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { THEME } from '../data/portfolioData'

export function CredentialsSection({ education, certifications }) {
  const [activeTab, setActiveTab] = useState('academic')

  const tabs = [
    { id: 'academic', label: `Academic (${education.length})` },
    { id: 'certifications', label: `Certifications (${certifications.length})` },
  ]

  return (
    <div>
      <div className="credentials-switch" role="tablist" aria-label="Credentials view">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`credentials-switch-btn ${isActive ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {isActive && (
                <motion.span
                  layoutId="credentials-switch-pill"
                  className="credentials-switch-pill"
                  transition={{ duration: 0.3, ease: THEME.transitions.smooth }}
                />
              )}
              <span style={{ position: 'relative', zIndex: 1 }}>{tab.label}</span>
            </button>
          )
        })}
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'academic' ? (
          <motion.div
            key="academic"
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 16 }}
            transition={{ duration: 0.28, ease: THEME.transitions.smooth }}
          >
            {education.map((edu, idx) => (
              <div key={edu.id || idx} className="ledger-item">
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '12px',
                    marginBottom: '6px',
                    flexWrap: 'wrap',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    {edu.logoUrl && (
                      <img
                        src={edu.logoUrl}
                        alt={edu.institution}
                        style={{
                          width: '36px',
                          height: '36px',
                          objectFit: 'cover',
                          border: `1px solid ${THEME.colors.border}`,
                        }}
                      />
                    )}
                    <h3 style={{ fontSize: '22px', fontWeight: '700', color: THEME.colors.ink }}>
                      {edu.institution}
                    </h3>
                  </div>
                  <span className="font-mono" style={{ fontSize: '11px', color: THEME.colors.inkMuted }}>
                    {edu.level}
                  </span>
                </div>
                <p style={{ fontSize: '14.5px', fontWeight: '600', color: THEME.colors.accent, marginBottom: '10px' }}>
                  {edu.degree}
                </p>
                <p style={{ fontSize: '14px', lineHeight: '1.65', color: THEME.colors.inkSecondary }}>
                  {edu.description}
                </p>
              </div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            key="certifications"
            id="certifications"
            className="certifications-grid"
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.28, ease: THEME.transitions.smooth }}
          >
            {certifications.map((cert, idx) => (
              <div key={`${cert.title}-${idx}`} className="ledger-item">
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: '12px',
                    marginBottom: '6px',
                    flexWrap: 'wrap',
                  }}
                >
                  <span
                    className="font-mono"
                    style={{ fontSize: '10.5px', color: THEME.colors.inkMuted, textTransform: 'uppercase' }}
                  >
                    {cert.badge}
                  </span>
                  <span className="font-mono" style={{ fontSize: '11px', color: THEME.colors.inkMuted }}>
                    {cert.year}
                  </span>
                </div>
                <h3 style={{ fontSize: '19px', fontWeight: '700', color: THEME.colors.ink, marginBottom: '6px' }}>
                  {cert.title}
                </h3>
                <p style={{ fontSize: '13.5px', lineHeight: '1.55', color: THEME.colors.inkSecondary, marginBottom: '6px' }}>
                  {cert.desc}
                </p>
                <span className="font-mono" style={{ fontSize: '11px', color: THEME.colors.inkMuted }}>
                  Issuer: {cert.issuer}
                </span>
                {cert.imageUrl && (
                  <div style={{ marginTop: '12px' }}>
                    <img
                      src={cert.imageUrl}
                      alt={cert.title}
                      style={{
                        width: '100%',
                        maxWidth: '280px',
                        aspectRatio: '16 / 10',
                        objectFit: 'cover',
                        border: `1px solid ${THEME.colors.border}`,
                        display: 'block',
                      }}
                    />
                  </div>
                )}
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
