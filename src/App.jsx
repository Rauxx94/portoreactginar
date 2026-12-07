import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import './portfolio.css'
import { THEME } from './data/portfolioData'
import { usePortfolioData } from './data/usePortfolioData'
import { SectionHeader, SectionWrapper } from './components/Layout'
import { Marquee, ScrollProgressLine, WordReveal } from './components/MotionEffects'
import { InfiniteDraggableGrid, VideoShowcaseCard } from './components/ShowcaseWidgets'
import { FloatingMusicPlayer, TopNav } from './components/FloatingControls'
import { Preloader } from './components/Preloader'
import { Keyboard3D } from './components/Keyboard3D'
import { AdminPage } from './components/AdminPage'
import { ProjectModal } from './components/ProjectModal'

function PortfolioView({ data, onOpenAdmin }) {
  const [selectedProject, setSelectedProject] = useState(null)
  const heroRef = useRef(null)
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const portraitY = useTransform(heroScroll, [0, 1], [0, 48])
  const headlineY = useTransform(heroScroll, [0, 1], [0, 24])

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  const { profile, education, projects, techStack, volunteers, certifications } = data

  return (
    <div className="app-root">
      <Preloader />
      <ScrollProgressLine />
      <TopNav onNavigate={scrollToSection} />
      <FloatingMusicPlayer />

      {/* ================= HERO ================= */}
      <section id="home" ref={heroRef} className="hero-section">
        <Keyboard3D />

        <div className="container-editorial" style={{ position: 'relative', zIndex: 2 }}>
          <motion.div
            className="hero-meta-bar"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.35, ease: THEME.transitions.smooth }}
          >
            <span>{profile.tagline}</span>
            <span>{profile.location}</span>
          </motion.div>

          <div className="hero-grid">
            <motion.div style={{ y: headlineY }}>
              <h1 className="hero-headline">
                <WordReveal text={profile.firstName} delay={1.35} stagger={0.07} />
                <br />
                <WordReveal text={profile.lastName} delay={1.5} stagger={0.07} className="hero-headline-serif" />
              </h1>

              <motion.p
                className="hero-lead"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 1.65, ease: THEME.transitions.smooth }}
              >
                {profile.bio}
              </motion.p>

              <motion.div
                className="hero-actions"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 1.78, ease: THEME.transitions.smooth }}
              >
                <button className="btn-primary" onClick={() => scrollToSection('projects')}>
                  <span>Selected Works</span>
                  <span>↓</span>
                </button>
                <a
                  className="btn-secondary"
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault()
                    scrollToSection('contact')
                  }}
                >
                  <span>Get in Touch</span>
                  <span>↗</span>
                </a>
              </motion.div>
            </motion.div>

            <motion.div
              className="hero-portrait-frame"
              style={{ y: portraitY }}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 1.45, ease: THEME.transitions.smooth }}
            >
              <img
                src={profile.photoUrl}
                onError={(e) => {
                  e.currentTarget.src =
                    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80'
                }}
                alt={`${profile.firstName} ${profile.lastName}`}
                className="hero-portrait-img"
              />
              <div className="hero-portrait-caption">
                <span>{profile.photoCaptionLeft}</span>
                <span>{profile.photoCaptionRight}</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ================= PROJECTS ================= */}
      <SectionWrapper id="projects">
        <SectionHeader
          index="01 / Selected Works"
          title="Featured Projects."
          description="Proyek pilihan yang mencakup aplikasi web modern, sistem reservasi mobile-cloud, hingga analitik berbasis machine learning."
        />

        <div className="projects-grid">
          {projects.map((project, idx) => (
            <VideoShowcaseCard
              key={project.id}
              project={project}
              index={idx}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      </SectionWrapper>

      {/* ================= EDUCATION & CERTIFICATIONS ================= */}
      <SectionWrapper id="education">
        <SectionHeader
          index="02 / Background & Credentials"
          title="Education & Certifications."
          description="Fondasi akademis di bidang Sistem Informasi beserta pencapaian teknis yang terverifikasi."
        />

        <div className="ledger-grid">
          <div>
            <div className="ledger-block-title">Academic Education</div>
            {education.map((edu, idx) => (
              <motion.div
                key={edu.id || idx}
                className="ledger-item"
                initial={{ opacity: 0, x: -14 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: THEME.transitions.smooth }}
              >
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
                          width: '32px',
                          height: '32px',
                          objectFit: 'cover',
                          border: `1px solid ${THEME.colors.border}`,
                        }}
                      />
                    )}
                    <h3 style={{ fontSize: '20px', fontWeight: '700', color: THEME.colors.ink }}>
                      {edu.institution}
                    </h3>
                  </div>
                  <span className="font-mono" style={{ fontSize: '11px', color: THEME.colors.inkMuted }}>
                    {edu.level}
                  </span>
                </div>
                <p style={{ fontSize: '14px', fontWeight: '600', color: THEME.colors.accent, marginBottom: '10px' }}>
                  {edu.degree}
                </p>
                <p style={{ fontSize: '13.5px', lineHeight: '1.6', color: THEME.colors.inkSecondary }}>
                  {edu.description}
                </p>
              </motion.div>
            ))}
          </div>

          <div id="certifications">
            <div className="ledger-block-title">Certifications &amp; Rewards</div>
            {certifications.map((cert, idx) => (
              <motion.div
                key={`${cert.title}-${idx}`}
                className="ledger-item"
                initial={{ opacity: 0, x: -14 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1, ease: THEME.transitions.smooth }}
              >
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
                <h3 style={{ fontSize: '18px', fontWeight: '700', color: THEME.colors.ink, marginBottom: '6px' }}>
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
              </motion.div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* ================= TECH STACK ================= */}
      <SectionWrapper id="tech-stack">
        <SectionHeader
          index="03 / Core Competencies"
          title="Tech Stack."
          description="Bahasa, framework, dan perkakas yang digunakan secara rutin dalam pengembangan sistem."
        />

        <div className="tech-strip">
          <Marquee speed={40} pauseOnHover repeat={4}>
            {techStack.map((item, idx) => (
              <div key={`${item.name}-${idx}`} className="tech-pill">
                <img
                  src={item.icon}
                  alt={item.name}
                  style={{ width: '22px', height: '22px', objectFit: 'contain' }}
                />
                <span className="font-mono" style={{ fontSize: '12px', fontWeight: '500', color: THEME.colors.ink }}>
                  {item.name}
                </span>
              </div>
            ))}
          </Marquee>
        </div>
      </SectionWrapper>

      {/* ================= VOLUNTEERS & ACTIVITIES ================= */}
      <SectionWrapper id="volunteers" style={{ borderBottom: 'none' }}>
        <SectionHeader
          index="04 / Engagement & Leadership"
          title="Volunteers & Activities."
          description="Dokumentasi kepemimpinan, asisten laboratorium, kepanitiaan teknologi, dan kontribusi komunitas."
        />
        <InfiniteDraggableGrid gallery={volunteers} />
      </SectionWrapper>

      {/* ================= FOOTER ================= */}
      <footer id="contact" className="editorial-footer">
        <div className="container-editorial">
          <div className="footer-top">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: THEME.transitions.smooth }}
            >
              <span
                className="font-mono"
                style={{
                  fontSize: '11px',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: THEME.colors.accentLight,
                  display: 'block',
                  marginBottom: '12px',
                }}
              >
                05 / Contact
              </span>
              <h2 className="footer-headline">
                Let&apos;s build something <em>solid</em>.
              </h2>
            </motion.div>

            <div className="footer-links">
              <a href={profile.githubUrl} className="footer-link">
                GitHub ↗
              </a>
              <a href={profile.linkedinUrl} className="footer-link">
                LinkedIn ↗
              </a>
              <a href={profile.emailUrl} className="footer-link">
                Email Direct ↗
              </a>
              <a
                href="#/admin"
                className="footer-link"
                onClick={(e) => {
                  e.preventDefault()
                  onOpenAdmin()
                }}
              >
                Admin ⚙
              </a>
            </div>
          </div>

          <div className="footer-bottom">
            <span>{profile.footerNote}</span>
            <span>© 2026</span>
          </div>
        </div>
      </footer>

      <ProjectModal
        key={selectedProject?.id ?? 'none'}
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  )
}

export default function App() {
  const { data, setData, resetToDefault } = usePortfolioData()
  const [isAdmin, setIsAdmin] = useState(() => window.location.hash === '#/admin')

  useEffect(() => {
    const onHashChange = () => setIsAdmin(window.location.hash === '#/admin')
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const openAdmin = () => {
    window.location.hash = '#/admin'
    setIsAdmin(true)
    window.scrollTo(0, 0)
  }

  const closeAdmin = () => {
    window.location.hash = ''
    setIsAdmin(false)
    window.scrollTo(0, 0)
  }

  if (isAdmin) {
    return (
      <AdminPage
        data={data}
        setData={setData}
        onReset={resetToDefault}
        onBack={closeAdmin}
      />
    )
  }

  return <PortfolioView data={data} onOpenAdmin={openAdmin} />
}
