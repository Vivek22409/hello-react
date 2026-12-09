import { useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { Eye, EyeOff } from 'lucide-react'
import { useAuth } from '../auth/useAuth.js'
import { usePageTitle } from '../usePageTitle.js'

// Compact, single-card layout so the whole form (including the button)
// fits on screen without scrolling.
export default function Login() {
  const { user, signUp, logIn } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [mode, setMode] = useState('login') // 'login' | 'signup'
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  usePageTitle(mode === 'login' ? 'Log in' : 'Create account')

  // Where to go after logging in: the members-only page they tried to open,
  // or the reading room by default.
  const goTo = location.state?.from || '/reading-room'

  if (user) return <Navigate to={goTo} replace />

  const isSignup = mode === 'signup'

  const switchMode = (next) => {
    setMode(next)
    setError('')
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const details = {
      name: form.get('name') || '',
      email: form.get('email'),
      password: form.get('password'),
    }
    setBusy(true)
    setError('')
    try {
      if (isSignup) await signUp(details)
      else await logIn(details)
      navigate(goTo, { replace: true })
    } catch (err) {
      setError(err.message)
      setBusy(false)
    }
  }

  return (
    <section className="auth-page">
      <div className="form-card auth-card">
        <h1>{isSignup ? 'Join the reading room' : 'Welcome back'}</h1>
        <p className="auth-lead">
          {isSignup
            ? 'Create a free account to open the members-only readings.'
            : 'Log in to open the members-only readings.'}
        </p>

        <div className="tabs" role="tablist" aria-label="Log in or create an account">
          <button
            type="button"
            role="tab"
            aria-selected={!isSignup}
            className={`tab${!isSignup ? ' is-active' : ''}`}
            onClick={() => switchMode('login')}
          >
            Log in
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={isSignup}
            className={`tab${isSignup ? ' is-active' : ''}`}
            onClick={() => switchMode('signup')}
          >
            Create account
          </button>
        </div>

        <form onSubmit={onSubmit} key={mode}>
          {isSignup && (
            <div className="field">
              <label htmlFor="name">Your name</label>
              <input id="name" name="name" autoComplete="name" required />
            </div>
          )}
          <div className="field">
            <label htmlFor="email">Email address</label>
            <input id="email" name="email" type="email" autoComplete="email" required />
          </div>
          <div className="field">
            <label htmlFor="password">
              Password
              {isSignup && <span className="label-hint"> (at least 6 characters)</span>}
            </label>
            <div className="password-field">
              <input
                id="password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                minLength={6}
                autoComplete={isSignup ? 'new-password' : 'current-password'}
                required
              />
              <button
                type="button"
                className="password-toggle"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                aria-pressed={showPassword}
                onClick={() => setShowPassword((s) => !s)}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}

          <button type="submit" className="button auth-submit" disabled={busy}>
            {busy ? 'Please wait…' : isSignup ? 'Create account' : 'Log in'}
          </button>

          <p className="auth-note">
            Demo login: accounts are saved only in this browser. Please don’t reuse a real password.
          </p>
        </form>
      </div>
    </section>
  )
}
