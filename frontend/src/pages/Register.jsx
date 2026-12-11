/**
 * Register page – customer or seller.
 * URL: /register          → customer by default
 * URL: /register?role=seller → pre-selects seller
 */

import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { authApi } from '../services/api.js'
import { useAuth } from '../context/AuthContext.jsx'
import { validateTanzanianPhone } from '../utils/tanzania.js'
import './Auth.css'

function validate(form) {
  const e = {}
  const name = form.name.trim()
  if (!name)              e.name = 'Full name is required.'
  else if (name.length < 3) e.name = 'Name must be at least 3 characters.'

  if (!form.email.trim()) e.email = 'Email is required.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
    e.email = 'Enter a valid email address.'

  if (!form.phone.trim()) e.phone = 'Phone number is required.'
  else if (!validateTanzanianPhone(form.phone))
    e.phone = 'Enter a valid Tanzanian phone number (e.g. +255 712 345 678).'

  if (!form.password)         e.password = 'Password is required.'
  else if (form.password.length < 8) e.password = 'Password must be at least 8 characters.'
  else if (!/[A-Z]/.test(form.password) || !/[a-z]/.test(form.password) || !/\d/.test(form.password))
    e.password = 'Include an uppercase letter, a lowercase letter, and a number.'

  if (form.password !== form.confirmPassword)
    e.confirmPassword = 'Passwords do not match.'

  return e
}

export default function Register() {
  const { login } = useAuth()
  const navigate  = useNavigate()
  const [searchParams] = useSearchParams()

  const defaultRole = searchParams.get('role') === 'seller' ? 'seller' : 'customer'

  const [form, setForm] = useState({
    name: '', email: '', phone: '', password: '', confirmPassword: '',
    role: defaultRole,
  })
  const [errors, setErrors]   = useState({})
  const [apiError, setApiError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: '' }))
    setApiError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate(form)
    if (Object.keys(errs).length) { setErrors(errs); return }

    setLoading(true)
    setApiError('')
    try {
      const data = await authApi.register({
        name:     form.name.trim(),
        email:    form.email.trim().toLowerCase(),
        phone:    form.phone.trim(),
        password: form.password,
        role:     form.role,
      })
      login(data.token, data.user)
      navigate(form.role === 'seller' ? '/seller/dashboard' : '/customer/dashboard', { replace: true })
    } catch (err) {
      setApiError(err.message || 'Registration failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="hm-auth-page">
      <div className="hm-auth-card hm-auth-card--wide hm-card">
        <div className="hm-auth-card__header">
          <Link to="/" className="hm-auth-logo">
            <span>🛒</span> Happy<span className="hm-auth-logo__accent">Mart</span>
          </Link>
          <h1>Create your account</h1>
          <p>Join Tanzania's growing online marketplace</p>
        </div>

        {/* Role selector */}
        <div className="hm-role-selector">
          {['customer', 'seller'].map((r) => (
            <button
              key={r}
              type="button"
              className={`hm-role-btn${form.role === r ? ' hm-role-btn--active' : ''}`}
              onClick={() => { setForm((prev) => ({ ...prev, role: r })); setApiError('') }}
            >
              <span>{r === 'customer' ? '🛍️' : '🏪'}</span>
              <strong>{r === 'customer' ? 'I want to shop' : 'I want to sell'}</strong>
              <small>{r === 'customer' ? 'Browse products & place orders' : 'Create a shop & sell products'}</small>
            </button>
          ))}
        </div>

        {apiError && (
          <div className="hm-alert hm-alert-error" role="alert">{apiError}</div>
        )}

        <form className="hm-auth-form hm-auth-form--grid" noValidate onSubmit={handleSubmit}>
          <div className="hm-form-group">
            <label className="hm-label" htmlFor="name">Full name</label>
            <input className={`hm-input${errors.name ? ' hm-input--error' : ''}`}
              id="name" name="name" type="text" autoComplete="name"
              placeholder="Your full name" value={form.name} onChange={handleChange} />
            {errors.name && <p className="hm-field-error">{errors.name}</p>}
          </div>

          <div className="hm-form-group">
            <label className="hm-label" htmlFor="email">Email address</label>
            <input className={`hm-input${errors.email ? ' hm-input--error' : ''}`}
              id="email" name="email" type="email" autoComplete="email"
              placeholder="you@example.com" value={form.email} onChange={handleChange} />
            {errors.email && <p className="hm-field-error">{errors.email}</p>}
          </div>

          <div className="hm-form-group">
            <label className="hm-label" htmlFor="phone">Phone number</label>
            <input className={`hm-input${errors.phone ? ' hm-input--error' : ''}`}
              id="phone" name="phone" type="tel" autoComplete="tel"
              placeholder="+255 712 345 678" value={form.phone} onChange={handleChange} />
            {errors.phone && <p className="hm-field-error">{errors.phone}</p>}
          </div>

          <div className="hm-form-group">
            <label className="hm-label" htmlFor="password">Password</label>
            <input className={`hm-input${errors.password ? ' hm-input--error' : ''}`}
              id="password" name="password" type="password" autoComplete="new-password"
              placeholder="Min. 8 characters" value={form.password} onChange={handleChange} />
            {errors.password && <p className="hm-field-error">{errors.password}</p>}
          </div>

          <div className="hm-form-group">
            <label className="hm-label" htmlFor="confirmPassword">Confirm password</label>
            <input className={`hm-input${errors.confirmPassword ? ' hm-input--error' : ''}`}
              id="confirmPassword" name="confirmPassword" type="password" autoComplete="new-password"
              placeholder="Repeat your password" value={form.confirmPassword} onChange={handleChange} />
            {errors.confirmPassword && <p className="hm-field-error">{errors.confirmPassword}</p>}
          </div>

          <button className="hm-btn hm-btn-primary hm-auth-form__submit"
            type="submit" disabled={loading}>
            {loading ? 'Creating account…' : `Register as ${form.role === 'seller' ? 'Seller' : 'Customer'}`}
          </button>
        </form>

        <p className="hm-auth-card__footer">
          Already have an account?{' '}
          <Link to="/login" className="hm-auth-link">Log in here</Link>
        </p>
      </div>
    </div>
  )
}
