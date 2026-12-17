import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import Lenis from 'lenis'
import './portfolio.css'
import { THEME } from './data/portfolioData'
import { usePortfolioData } from './data/usePortfolioData'
import { SectionHeader, SectionWrapper } from './components/Layout'
import { Marquee, ScrollProgressLine, WordReveal } from './components/MotionEffects'
import { VolunteersFadeGallery } from './components/ShowcaseWidgets'
import { HorizontalProjectsShowcase } from './components/HorizontalProjectsShowcase'
import { MinimalCursor } from './components/MinimalCursor'
import { FloatingMusicPlayer, TopNav } from './components/FloatingControls'
import { Preloader } from './components/Preloader'
import { Keyboard3D } from './components/Keyboard3D'
import { AdminPage } from './components/AdminPage'
import { ProjectModal } from './components/ProjectModal'
import { CredentialsSection } from './components/CredentialsSection'

function PortfolioView({ data, onOpenAdmin }) {
  const [selectedProject, setSelectedProject] = useState(null)
  const [introDone, setIntroDone] = useState(false)
  const heroRef = useRef(null)
  const lenisRef = useRef(null)

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })
    lenisRef.current = lenis

    let rafId = null
    function raf(time) {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  useEffect(() => {
    if (!lenisRef.current) return
    if (selectedProject) lenisRef.current.stop()
    else lenisRef.current.start()
  }, [selectedProject])
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const portraitY = useTransform(heroScroll, [0, 1], [0, 48])
  const headlineY = useTransform(heroScroll, [0, 1], [0, 24])

  const scrollToSection = (id) => {
    const el = document.getElementById(id)
    if (!el) return
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -64 })
    } else {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const { profile, education, projects, techStack, volunteers, certifications } = data

  return (
    <div className="app-root has-custom-cursor">
      <MinimalCursor />
      <Preloader onComplete={() => setIntroDone(true)} />
      <ScrollProgressLine />
      <TopNav onNavigate={scrollToSection} onOpenAdmin={onOpenAdmin} />
      <FloatingMusicPlayer />

      {/* ================= HERO (JONSON-INSPIRED MINIMALIST OPENING) ================= */}
      <section id="home" ref={heroRef} className="jonson-hero">
        <Keyboard3D />

        <div className="container-editorial jonson-hero-inner" style={{ position: 'relative', zIndex: 2 }}>
          <motion.div style={{ y: headlineY, width: '100%' }}>
            <h1 className="jonson-wordmark">
              <WordReveal text={`${profile.firstName.toUpperCase()}.`} delay={2.1} stagger={0.08} />
            </h1>
          </motion.div>

          <motion.div
            className="jonson-sub"
            initial={{ opacity: 0, y: 14 }}
            animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: 0.55, delay: 0.28, ease: THEME.transitions.smooth }}
          >
            <p>Fullstack Developer &amp; UI/UX Designer</p>
            <p>
              Information Systems at{' '}
              <a
                href="#education"
                onClick={(e) => {
                  e.preventDefault()
                  scrollToSection('education')
                }}
              >
                Horizon University
              </a>
            </p>
          </motion.div>
        </div>
      </section>

      {/* ================= ABOUT & PORTRAIT ================= */}
      <SectionWrapper id="about">
        <div className="about-split-grid">
          <div>
            <span className="section-index">00 / Profile</span>
            <h2 className="section-heading" style={{ marginBottom: '20px' }}>
              {profile.firstName} <em className="font-serif" style={{ fontWeight: 400 }}>{profile.lastName}</em>
            </h2>
            <p className="hero-lead">{profile.bio}</p>

            <div className="hero-actions" style={{ marginBottom: '28px' }}>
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
            </div>

            <div className="hero-quick-meta">
              <div>
                <span className="font-mono" style={{ fontSize: '10px', color: THEME.colors.inkMuted, display: 'block', marginBottom: '4px' }}>
                  LOCATION
                </span>
                <span style={{ fontSize: '13.5px', fontWeight: 500, color: THEME.colors.ink }}>
                  Karawang, West Java
                </span>
              </div>
              <div>
                <span className="font-mono" style={{ fontSize: '10px', color: THEME.colors.inkMuted, display: 'block', marginBottom: '4px' }}>
                  DIRECT EMAIL
                </span>
                <a
                  href={profile.emailUrl}
                  style={{ fontSize: '13.5px', fontWeight: 500, color: THEME.colors.ink, textDecoration: 'none' }}
                >
                  ginartri@gmail.com ↗
                </a>
              </div>
            </div>
          </div>

          <motion.div className="hero-portrait-frame" style={{ y: portraitY }}>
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
      </SectionWrapper>

      {/* ================= PROJECTS (SCROLL-LOCK HORIZONTAL) ================= */}
      <section id="projects">
        <HorizontalProjectsShowcase projects={projects} onSelect={setSelectedProject} />
      </section>

      {/* ================= EDUCATION & CERTIFICATIONS ================= */}
      <SectionWrapper id="education">
        <SectionHeader
          index="02 / Background & Credentials"
          title="Education & Certifications."
          description="Fondasi akademis di bidang Sistem Informasi beserta pencapaian teknis yang terverifikasi."
        />

        <CredentialsSection education={education} certifications={certifications} />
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
        <VolunteersFadeGallery gallery={volunteers} />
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
