import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import FeatureBlock from '@/components/FeatureBlock/FeatureBlock'
import { features } from '@/data/features'
import styles from './WhyChooseUs.module.css'

const directions = [-70, 0, 70]

export default function WhyChooseUs() {
  const { ref, inView } = useInView({ threshold: 0.15, triggerOnce: true })

  return (
    <section className={styles.section} id="why-us">
      <div className="container">
        <motion.div
          className={styles.header}
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.6 }}
        >
          <span className={styles.eyebrow}>Why Choose Us</span>
          <h2 className={styles.heading}>Why Chicagoans Trust Us</h2>
        </motion.div>

        <div className={styles.grid}>
          {features.map((f, i) => (
            <motion.div
              key={f.id}
              initial={{ opacity: 0, x: directions[i] }}
              animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: directions[i] }}
              transition={{ duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
            >
              <FeatureBlock icon={f.icon} title={f.title} desc={f.desc} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
