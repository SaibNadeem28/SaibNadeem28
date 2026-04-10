import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaCheckCircle } from 'react-icons/fa'
import { services } from '@/data/services'
import styles from './ContactForm.module.css'

const initial = { name: '', phone: '', email: '', service: '', message: '' }

function validate(data) {
  const errors = {}
  if (!data.name.trim()) errors.name = 'Name is required.'
  if (!data.email.trim()) errors.email = 'Email is required.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = 'Enter a valid email.'
  if (!data.message.trim()) errors.message = 'Message is required.'
  else if (data.message.trim().length < 10) errors.message = 'Please give a bit more detail (10+ chars).'
  return errors
}

export default function ContactForm() {
  const [form, setForm] = useState(initial)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const handleChange = e => {
    const { name, value } = e.target
    setForm(f => ({ ...f, [name]: value }))
    if (errors[name]) setErrors(er => ({ ...er, [name]: '' }))
  }

  const handleSubmit = e => {
    e.preventDefault()
    const errs = validate(form)
    if (Object.keys(errs).length) { setErrors(errs); return }
    setSubmitting(true)
    setTimeout(() => { setSubmitting(false); setSubmitted(true) }, 900)
  }

  return (
    <div className={styles.wrap}>
      <AnimatePresence mode="wait">
        {submitted ? (
          <motion.div
            key="success"
            className={styles.success}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
          >
            <FaCheckCircle className={styles.successIcon} />
            <h3>Message Received!</h3>
            <p>Thanks for reaching out. We'll contact you within a few hours.</p>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            className={styles.form}
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className={styles.row}>
              <div className={styles.field}>
                <label className={styles.label}>Your Name *</label>
                <input
                  className={`${styles.input} ${errors.name ? styles.inputError : ''}`}
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="John Smith"
                />
                {errors.name && <span className={styles.error}>{errors.name}</span>}
              </div>
              <div className={styles.field}>
                <label className={styles.label}>Phone</label>
                <input
                  className={styles.input}
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="(773) 000-0000"
                />
              </div>
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Email Address *</label>
              <input
                className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
              />
              {errors.email && <span className={styles.error}>{errors.email}</span>}
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Service Needed</label>
              <select
                className={styles.input}
                name="service"
                value={form.service}
                onChange={handleChange}
              >
                <option value="">— Select a service —</option>
                {services.map(s => (
                  <option key={s.id} value={s.title}>{s.title}</option>
                ))}
              </select>
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Message *</label>
              <textarea
                className={`${styles.input} ${styles.textarea} ${errors.message ? styles.inputError : ''}`}
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Describe your plumbing issue..."
                rows={5}
              />
              {errors.message && <span className={styles.error}>{errors.message}</span>}
            </div>

            <button
              type="submit"
              className={styles.submit}
              disabled={submitting}
            >
              {submitting ? 'Sending…' : 'Send Message'}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}
