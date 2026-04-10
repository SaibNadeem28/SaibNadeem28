import {
  FaShieldAlt, FaClock, FaHandshake,
} from 'react-icons/fa'
import styles from './FeatureBlock.module.css'

const iconMap = { FaShieldAlt, FaClock, FaHandshake }

export default function FeatureBlock({ icon, title, desc }) {
  const Icon = iconMap[icon]
  return (
    <div className={styles.block}>
      <div className={styles.iconWrap}>
        {Icon && <Icon />}
      </div>
      <div className={styles.divider} />
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.desc}>{desc}</p>
    </div>
  )
}
