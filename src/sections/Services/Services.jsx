import SectionWrapper from '@/components/SectionWrapper/SectionWrapper'
import ServiceCard from '@/components/ServiceCard/ServiceCard'
import { services } from '@/data/services'
import styles from './Services.module.css'

export default function Services() {
  return (
    <section className={styles.section} id="services">
      <div className="container">
        <SectionWrapper className={styles.header}>
          <span className={styles.eyebrow}>What We Do</span>
          <h2 className={styles.heading}>Everything You Need,<br /> Done Right</h2>
          <p className={styles.sub}>
            From routine drain cleaning to emergency sewer repairs — our licensed plumbers
            handle it all for residential and commercial properties across Chicago and the
            Northwest Suburbs.
          </p>
        </SectionWrapper>

        <div className={styles.grid}>
          {services.map((s, i) => (
            <SectionWrapper key={s.id} delay={Math.min(i * 0.06, 0.5)}>
              <ServiceCard icon={s.icon} title={s.title} desc={s.desc} />
            </SectionWrapper>
          ))}
        </div>
      </div>
    </section>
  )
}
