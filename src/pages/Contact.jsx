import { useState } from 'react'
import './Contact.css'

export default function Contact() {
  const [form, setForm]       = useState({ name: '', email: '', phone: '', message: '' })
  const [errors, setErrors]   = useState({})
  const [submitted, setSubmitted] = useState(false)

  const validate = () => {
    const e = {}
    if (!form.name.trim())    e.name    = 'Name is required.'
    if (!form.email.trim())   e.email   = 'Email is required.'
    if (!form.message.trim()) e.message = 'Message is required.'
    return e
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((p) => ({ ...p, [name]: value }))
    setErrors((p) => ({ ...p, [name]: '' }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="hm-contact hm-page">
        <div className="hm-container hm-contact__wrap">
          <div className="hm-contact__card hm-card">
            <div className="hm-empty">
              <span className="hm-empty__icon">✅</span>
              <p className="hm-empty__title">Message sent!</p>
              <p className="hm-empty__desc">
                Thank you, {form.name.split(' ')[0]}. We'll get back to you at {form.email} as soon as possible.
              </p>
              <button className="hm-btn hm-btn-primary" onClick={() => { setForm({ name:'', email:'', phone:'', message:'' }); setSubmitted(false) }}>
                Send another message
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="hm-contact hm-page">
      <div className="hm-container hm-contact__wrap">
        <div className="hm-contact__info">
          <span className="hm-hero__eyebrow">GET IN TOUCH</span>
          <h1>Contact HappyMart</h1>
          <p>Have a question? Want to become a seller? We're here to help.</p>

          <div className="hm-contact__details">
            <div className="hm-contact__detail">
              <span>📧</span>
              <div>
                <strong>Email</strong>
                <a href="mailto:hello@happymart.co.tz">hello@happymart.co.tz</a>
              </div>
            </div>
            <div className="hm-contact__detail">
              <span>📞</span>
              <div>
                <strong>Phone / WhatsApp</strong>
                <a href="tel:+255000000000">+255 000 000 000</a>
              </div>
            </div>
            <div className="hm-contact__detail">
              <span>📍</span>
              <div>
                <strong>Location</strong>
                <span>Dar es Salaam, Tanzania</span>
              </div>
            </div>
          </div>
        </div>

        <div className="hm-contact__card hm-card">
          <h2>Send us a message</h2>
          <form className="hm-auth-form" noValidate onSubmit={handleSubmit}>
            <div className="hm-form-group">
              <label className="hm-label" htmlFor="c-name">Full name</label>
              <input className={`hm-input${errors.name ? ' hm-input--error' : ''}`}
                id="c-name" name="name" type="text" placeholder="Your full name"
                value={form.name} onChange={handleChange} />
              {errors.name && <p className="hm-field-error">{errors.name}</p>}
            </div>

            <div className="hm-form-group">
              <label className="hm-label" htmlFor="c-email">Email address</label>
              <input className={`hm-input${errors.email ? ' hm-input--error' : ''}`}
                id="c-email" name="email" type="email" placeholder="you@example.com"
                value={form.email} onChange={handleChange} />
              {errors.email && <p className="hm-field-error">{errors.email}</p>}
            </div>

            <div className="hm-form-group">
              <label className="hm-label" htmlFor="c-phone">Phone (optional)</label>
              <input className="hm-input"
                id="c-phone" name="phone" type="tel" placeholder="+255 712 345 678"
                value={form.phone} onChange={handleChange} />
            </div>

            <div className="hm-form-group">
              <label className="hm-label" htmlFor="c-message">Message</label>
              <textarea className={`hm-textarea${errors.message ? ' hm-textarea--error' : ''}`}
                id="c-message" name="message" rows={5} placeholder="How can we help you?"
                value={form.message} onChange={handleChange} />
              {errors.message && <p className="hm-field-error">{errors.message}</p>}
            </div>

            <button className="hm-btn hm-btn-primary" type="submit" style={{ minHeight: 46 }}>
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
