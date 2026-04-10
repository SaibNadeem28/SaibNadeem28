import { motion } from 'framer-motion'
import { FaPhoneAlt, FaChevronDown, FaCheckCircle } from 'react-icons/fa'
import HeroCanvas from '@/components/HeroCanvas/HeroCanvas'
import Button from '@/components/Button/Button'
import styles from './Hero.module.css'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 32 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] },
})

export default function Hero() {
  return (
    <section className={styles.hero} id="home">
      {/* 3D Canvas */}
      <HeroCanvas />

      {/* Gradient overlay */}
      <div className={styles.overlay} />

      {/* Content */}
      <div className={`container ${styles.content}`}>
        <div className={styles.textBlock}>
          <motion.span className={styles.eyebrow} {...fadeUp(0.2)}>
            Chicago's Trusted Plumbers
          </motion.span>

          <motion.h1 className={styles.headline} {...fadeUp(0.35)}>
            Residential &amp; Commercial<br />
            <span className={styles.accentWord}>Plumbing Services</span>
          </motion.h1>

          <motion.p className={styles.subline} {...fadeUp(0.5)}>
            20+ years of expert service &nbsp;·&nbsp; Licensed &amp; Insured &nbsp;·&nbsp; 24/7 Emergency
          </motion.p>

          <motion.div className={styles.badges} {...fadeUp(0.6)}>
            {['Free Estimates', 'Same-Day Service', 'No Hidden Fees'].map(b => (
              <span key={b} className={styles.badge}>
                <FaCheckCircle className={styles.badgeIcon} /> {b}
              </span>
            ))}
          </motion.div>

          <motion.div className={styles.ctas} {...fadeUp(0.7)}>
            <Button href="tel:7733700079" variant="primary">
              <FaPhoneAlt /> Call (773) 370-0079
            </Button>
            <Button href="#contact" variant="outline">
              Get Free Estimate
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#services"
        className={styles.scrollDown}
        animate={{ y: [0, 9, 0] }}
        transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
        aria-label="Scroll to services"
      >
        <FaChevronDown />
      </motion.a>
    </section>
  )
}
