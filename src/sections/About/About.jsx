import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaWrench, FaMapMarkerAlt } from 'react-icons/fa'
import Button from '@/components/Button/Button'
import styles from './About.module.css'

const stats = [
  { value: '20+', label: 'Years Experience' },
  { value: '500+', label: 'Happy Customers' },
  { value: '24/7', label: 'Availability' },
]

export default function About() {
  const { ref, inView } = useInView({ threshold: 0.12, triggerOnce: true })

  return (
    <section className={styles.section} id="about" ref={ref}>
      <div className="container">
        <div className={styles.grid}>
          {/* Left: text */}
          <motion.div
            className={styles.left}
            initial={{ opacity: 0, x: -55 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -55 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className={styles.eyebrow}>About Us</span>
            <h2 className={styles.heading}>
              20+ Years Serving Chicago &amp; The Northwest Suburbs
            </h2>
            <p className={styles.body}>
              Founded by master plumber John Love, Love's Plumbing &amp; Sewer has been the
              go-to choice for Chicago homeowners and businesses since 2004. We bring
              over two decades of hands-on expertise to every job — big or small.
            </p>
            <p className={styles.body}>
              We're a local, family-owned business that genuinely cares about our
              community. Every technician is fully licensed, insured, and committed to
              doing the job right the first time. No shortcuts, no upselling — just
              honest, reliable plumbing service.
            </p>
            <p className={styles.body}>
              Whether it's a clogged drain at 3am or a complete sewer line replacement,
              we show up on time, communicate clearly, and treat your home like our own.
            </p>

            <div className={styles.stats}>
              {stats.map(s => (
                <div key={s.label} className={styles.stat}>
                  <span className={styles.statValue}>{s.value}</span>
                  <span className={styles.statLabel}>{s.label}</span>
                </div>
              ))}
            </div>

            <Button href="#contact" variant="primary">
              Get a Free Estimate
            </Button>
          </motion.div>

          {/* Right: decorative card */}
          <motion.div
            className={styles.right}
            initial={{ opacity: 0, x: 55 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 55 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className={styles.decorCard}>
              <div className={styles.decorStripe} />
              <div className={styles.decorContent}>
                <div className={styles.decorIcon}><FaWrench /></div>
                <p className={styles.decorEst}>Est. 2004</p>
                <h3 className={styles.decorTitle}>Love's Plumbing &amp; Sewer</h3>
                <div className={styles.decorLocation}>
                  <FaMapMarkerAlt />
                  <span>Chicago, IL 60641</span>
                </div>
                <div className={styles.decorBadges}>
                  <span>Licensed</span>
                  <span>Insured</span>
                  <span>Bonded</span>
                </div>
              </div>
            </div>

            {/* Floating accent box */}
            <div className={styles.accentBox}>
              <span className={styles.accentBoxNum}>4.6★</span>
              <span className={styles.accentBoxLabel}>Google Rating</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
