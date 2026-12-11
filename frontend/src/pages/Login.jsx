/**
 * Login page – shared by all roles.
 * On success, redirects to the user's dashboard based on their role.
 */

import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { authApi } from '../services/api.js'
import { useAuth } from '../context/AuthContext.jsx'
import './Auth.css'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const [form, setForm]       = useState({ email: '', password: '' })
  const [errors, setErrors]   = useState({})
  const [apiError, setApiError] = useState('')
  const [loading, setLoading] = useState(false)

  const validate = () => {
    const e = {}
    if (!form.email.trim())   e.email    = 'Email is required.'
    if (!form.password)       e.password = 'Password is required.'
    return e
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: '' }))
    setApiError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }

    setLoading(true)
    setApiError('')
    try {
      const data = await authApi.login(form)
      login(data.token, data.user)

      /* Go to the page they tried to visit, or their dashboard */
      const from = location.state?.from?.pathname
      const dashboard =
        data.user.role === 'admin'   ? '/admin' :
        data.user.role === 'seller'  ? '/seller/dashboard' :
                                       '/customer/dashboard'
      navigate(from || dashboard, { replace: true })
    } catch (err) {
      setApiError(err.message || 'Login failed. Check your email and password.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="hm-auth-page">
      <div className="hm-auth-card hm-card">
        <div className="hm-auth-card__header">
          <Link to="/" className="hm-auth-logo">
            <span>🛒</span> Happy<span className="hm-auth-logo__accent">Mart</span>
          </Link>
          <h1>Welcome back</h1>
          <p>Log in to your HappyMart account</p>
        </div>

        {apiError && (
          <div className="hm-alert hm-alert-error" role="alert">{apiError}</div>
        )}

        <form className="hm-auth-form" noValidate onSubmit={handleSubmit}>
          <div className="hm-form-group">
            <label className="hm-label" htmlFor="email">Email address</label>
            <input
              className={`hm-input${errors.email ? ' hm-input--error' : ''}`}
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange}
              aria-invalid={Boolean(errors.email)}
            />
            {errors.email && <p className="hm-field-error">{errors.email}</p>}
          </div>

          <div className="hm-form-group">
            <label className="hm-label" htmlFor="password">Password</label>
            <input
              className={`hm-input${errors.password ? ' hm-input--error' : ''}`}
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              placeholder="Enter your password"
              value={form.password}
              onChange={handleChange}
              aria-invalid={Boolean(errors.password)}
            />
            {errors.password && <p className="hm-field-error">{errors.password}</p>}
          </div>

          <button
            className="hm-btn hm-btn-primary"
            type="submit"
            disabled={loading}
            style={{ width: '100%', minHeight: 46 }}
          >
            {loading ? 'Logging in…' : 'Log In'}
          </button>
        </form>

        <p className="hm-auth-card__footer">
          Don't have an account?{' '}
          <Link to="/register" className="hm-auth-link">Register here</Link>
        </p>
      </div>
    </div>
  )
}
