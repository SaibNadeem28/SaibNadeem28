import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaWrench, FaBars, FaTimes, FaPhoneAlt } from 'react-icons/fa'
import { useNavScroll } from '@/hooks/useNavScroll'
import styles from './Navbar.module.css'

const navLinks = [
  { label: 'Home',         href: '#home' },
  { label: 'Services',     href: '#services' },
  { label: 'Why Choose Us',href: '#why-us' },
  { label: 'About',        href: '#about' },
  { label: 'Contact',      href: '#contact' },
]

export default function Navbar() {
  const isScrolled = useNavScroll(20)
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className={`${styles.nav} ${isScrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.inner}`}>
        {/* Logo */}
        <a href="#home" className={styles.logo} onClick={closeMenu}>
          <span className={styles.logoIcon}><FaWrench /></span>
          <span className={styles.logoText}>
            <span className={styles.logoAccent}>Love's</span> Plumbing
          </span>
        </a>

        {/* Desktop links */}
        <nav className={styles.links}>
          {navLinks.map(link => (
            <a key={link.href} href={link.href} className={styles.link}>
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <a href="tel:7733700079" className={styles.ctaBtn}>
          <FaPhoneAlt className={styles.ctaIcon} />
          (773) 370-0079
        </a>

        {/* Hamburger */}
        <button
          className={styles.hamburger}
          onClick={() => setMenuOpen(o => !o)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className={styles.mobileMenu}
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
          >
            {navLinks.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                className={styles.mobileLink}
                onClick={closeMenu}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                {link.label}
              </motion.a>
            ))}
            <a href="tel:7733700079" className={styles.mobileCta} onClick={closeMenu}>
              <FaPhoneAlt /> (773) 370-0079
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
