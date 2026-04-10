import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaPhoneAlt, FaMapMarkerAlt, FaClock, FaExternalLinkAlt } from 'react-icons/fa'
import ContactForm from '@/components/ContactForm/ContactForm'
import styles from './Contact.module.css'

export default function Contact() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section className={styles.section} id="contact" ref={ref}>
      {/* Emergency banner */}
      <div className={styles.emergencyBanner}>
        <div className="container">
          <div className={styles.bannerInner}>
            <FaPhoneAlt className={styles.bannerIcon} />
            <span>Need Emergency Plumbing? We Answer 24/7 — Call Now:</span>
            <a href="tel:7733700079" className={styles.bannerPhone}>(773) 370-0079</a>
          </div>
        </div>
      </div>

      <div className="container">
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 36 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 36 }}
          transition={{ duration: 0.6 }}
        >
          <span className={styles.eyebrow}>Get In Touch</span>
          <h2 className={styles.heading}>Request a Free Estimate</h2>
          <p className={styles.sub}>
            Fill out the form below and we'll get back to you within a few hours. For
            emergencies, call us directly — we're available 24/7.
          </p>
        </motion.div>

        <div className={styles.grid}>
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -45 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -45 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className={styles.formCard}>
              <ContactForm />
            </div>
          </motion.div>

          {/* Info */}
          <motion.div
            className={styles.info}
            initial={{ opacity: 0, x: 45 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 45 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className={styles.contactDetails}>
              <div className={styles.detailItem}>
                <div className={styles.detailIcon}><FaPhoneAlt /></div>
                <div>
                  <p className={styles.detailLabel}>Phone</p>
                  <a href="tel:7733700079" className={styles.detailValue}>(773) 370-0079</a>
                </div>
              </div>
              <div className={styles.detailItem}>
                <div className={styles.detailIcon}><FaMapMarkerAlt /></div>
                <div>
                  <p className={styles.detailLabel}>Address</p>
                  <p className={styles.detailValue}>5400 W Dakin St<br />Chicago, IL 60641</p>
                </div>
              </div>
              <div className={styles.detailItem}>
                <div className={styles.detailIcon}><FaClock /></div>
                <div>
                  <p className={styles.detailLabel}>Hours</p>
                  <p className={styles.detailValue}>Open 24/7 — Every Day</p>
                  <p className={styles.detailSub}>Including holidays &amp; weekends</p>
                </div>
              </div>
            </div>

            {/* Map placeholder */}
            <div className={styles.mapBox}>
              <div className={styles.mapGrid} />
              <div className={styles.mapOverlay}>
                <FaMapMarkerAlt className={styles.mapPin} />
                <p className={styles.mapAddress}>5400 W Dakin St, Chicago, IL</p>
                <a
                  href="https://www.google.com/maps/search/5400+W+Dakin+St+Chicago+IL"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.mapLink}
                >
                  View on Google Maps <FaExternalLinkAlt style={{ fontSize: '0.7rem' }} />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
