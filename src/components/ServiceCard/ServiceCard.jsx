import {
  MdPlumbing, MdWater, MdHotTub,
} from 'react-icons/md'
import {
  FaSnowflake, FaWater, FaFire, FaTint, FaToilet,
  FaThermometerHalf, FaExclamationTriangle,
  FaFileInvoiceDollar, FaPhoneAlt,
} from 'react-icons/fa'
import { GiPipes, GiRopeBridge } from 'react-icons/gi'
import styles from './ServiceCard.module.css'

const iconMap = {
  MdPlumbing,
  MdWater,
  MdHotTub,
  FaSnowflake,
  FaWater,
  FaFire,
  FaTint,
  FaToilet,
  FaThermometerHalf,
  FaExclamationTriangle,
  FaFileInvoiceDollar,
  FaPhoneAlt,
  GiPipes,
  GiRopeBridge,
}

export default function ServiceCard({ icon, title, desc }) {
  const Icon = iconMap[icon]
  return (
    <div className={styles.card}>
      <div className={styles.iconWrap}>
        {Icon && <Icon />}
      </div>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.desc}>{desc}</p>
    </div>
  )
}
