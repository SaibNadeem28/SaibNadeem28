import { FaWrench, FaPhoneAlt, FaMapMarkerAlt, FaClock, FaFacebook, FaGoogle } from 'react-icons/fa'
import { services } from '@/data/services'
import styles from './Footer.module.css'

const serviceAreas = [
  'Chicago', 'Norwood Park', 'Jefferson Park', 'Portage Park',
  'Irving Park', 'Elmwood Park', 'Park Ridge', 'Niles',
  'Skokie', 'Des Plaines', 'Harwood Heights', 'Norridge',
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        {/* Col 1 */}
        <div className={styles.col}>
          <div className={styles.logo}>
            <span className={styles.logoIcon}><FaWrench /></span>
            <span className={styles.logoText}>
              <span className={styles.logoAccent}>Love's</span> Plumbing
            </span>
          </div>
          <p className={styles.tagline}>
            Residential &amp; Commercial Plumbing Services in Chicago &amp; the Northwest Suburbs.
            Licensed, insured, and available 24/7.
          </p>
          <div className={styles.socials}>
            <a href="https://www.facebook.com/lovesplumbingandsewer/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className={styles.social}>
              <FaFacebook />
            </a>
            <a href="https://www.google.com/search?q=loves+plumbing+and+sewer+chicago" target="_blank" rel="noopener noreferrer" aria-label="Google" className={styles.social}>
              <FaGoogle />
            </a>
          </div>
        </div>

        {/* Col 2 - Services */}
        <div className={styles.col}>
          <h4 className={styles.colTitle}>Our Services</h4>
          <ul className={styles.list}>
            {services.slice(0, 8).map(s => (
              <li key={s.id}>
                <a href="#services" className={styles.listLink}>{s.title}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 3 - Contact */}
        <div className={styles.col}>
          <h4 className={styles.colTitle}>Contact Us</h4>
          <ul className={styles.contactList}>
            <li className={styles.contactItem}>
              <FaPhoneAlt className={styles.contactIcon} />
              <a href="tel:7733700079" className={styles.listLink}>(773) 370-0079</a>
            </li>
            <li className={styles.contactItem}>
              <FaMapMarkerAlt className={styles.contactIcon} />
              <span>5400 W Dakin St<br />Chicago, IL 60641</span>
            </li>
            <li className={styles.contactItem}>
              <FaClock className={styles.contactIcon} />
              <span>Open 24/7<br />Monday – Sunday</span>
            </li>
          </ul>
        </div>

        {/* Col 4 - Service areas */}
        <div className={styles.col}>
          <h4 className={styles.colTitle}>Service Areas</h4>
          <ul className={styles.list}>
            {serviceAreas.map(area => (
              <li key={area}>
                <span className={styles.areaItem}>{area}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className={styles.bottom}>
        <div className="container">
          <div className={styles.bottomInner}>
            <p className={styles.copy}>
              © {year} Love's Plumbing &amp; Sewer. All rights reserved.
            </p>
            <p className={styles.license}>
              Licensed &amp; Insured · Serving Chicago Since 2004
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
