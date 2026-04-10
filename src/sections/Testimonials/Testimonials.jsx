import SectionWrapper from '@/components/SectionWrapper/SectionWrapper'
import TestimonialCard from '@/components/TestimonialCard/TestimonialCard'
import { testimonials } from '@/data/testimonials'
import styles from './Testimonials.module.css'

export default function Testimonials() {
  return (
    <section className={styles.section} id="testimonials">
      <div className="container">
        <SectionWrapper className={styles.header}>
          <span className={styles.eyebrow}>Customer Reviews</span>
          <h2 className={styles.heading}>What Our Customers Say</h2>
          <p className={styles.sub}>
            Don't take our word for it — here's what real Chicago customers say about our service.
          </p>
        </SectionWrapper>

        <div className={styles.grid}>
          {testimonials.map((t, i) => (
            <SectionWrapper key={t.id} delay={i * 0.1}>
              <TestimonialCard {...t} />
            </SectionWrapper>
          ))}
        </div>

        <SectionWrapper className={styles.ratingBar} delay={0.4}>
          <div className={styles.ratingItem}>
            <span className={styles.ratingNum}>4.6★</span>
            <span className={styles.ratingLabel}>Google Rating</span>
          </div>
          <div className={styles.ratingDivider} />
          <div className={styles.ratingItem}>
            <span className={styles.ratingNum}>39+</span>
            <span className={styles.ratingLabel}>Google Reviews</span>
          </div>
          <div className={styles.ratingDivider} />
          <div className={styles.ratingItem}>
            <span className={styles.ratingNum}>20+</span>
            <span className={styles.ratingLabel}>Years in Business</span>
          </div>
        </SectionWrapper>
      </div>
    </section>
  )
}
