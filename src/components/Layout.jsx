import { motion } from 'motion/react'
import { THEME } from '../data/portfolioData'
import { HeadingReveal } from './MotionEffects'

export function SectionWrapper({ children, id, className = 'section-band', style }) {
  return (
    <motion.section
      id={id}
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-70px' }}
      transition={{ duration: 0.6, ease: THEME.transitions.smooth }}
      style={style}
    >
      <div className="container-editorial">{children}</div>
    </motion.section>
  )
}

export function SectionHeader({ index, title, description }) {
  return (
    <div className="section-header-row">
      <div>
        {index && (
          <motion.span
            className="section-index"
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, ease: THEME.transitions.smooth }}
          >
            {index}
          </motion.span>
        )}
        <HeadingReveal text={title} />
      </div>
      {description && (
        <motion.p
          className="section-subcopy"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1, ease: THEME.transitions.smooth }}
        >
          {description}
        </motion.p>
      )}
    </div>
  )
}
