import { FaStar, FaQuoteLeft } from 'react-icons/fa'
import styles from './TestimonialCard.module.css'

export default function TestimonialCard({ name, location, rating, text }) {
  return (
    <div className={styles.card}>
      <FaQuoteLeft className={styles.quote} />
      <div className={styles.stars}>
        {Array.from({ length: 5 }).map((_, i) => (
          <FaStar key={i} className={i < rating ? styles.starFilled : styles.starEmpty} />
        ))}
      </div>
      <p className={styles.text}>{text}</p>
      <div className={styles.author}>
        <div className={styles.avatar}>{name.charAt(0)}</div>
        <div>
          <p className={styles.name}>{name}</p>
          <p className={styles.location}>{location}</p>
        </div>
      </div>
    </div>
  )
}
