import { useState } from 'react'
import { login, signup } from '../api.js'

// something@something.tld (tld at least 2 letters); stricter than the browser's own check
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export default function Login({ onAuth }) {
  const [mode, setMode] = useState('login') // 'login' | 'signup'
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState(null)
  const [busy, setBusy] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError(null)

    const cleanEmail = email.trim()
    if (!EMAIL_RE.test(cleanEmail)) {
      setError('Please enter a valid email address')
      return
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters')
      return
    }

    setBusy(true)
    try {
      const result =
        mode === 'login'
          ? await login(cleanEmail, password)
          : await signup(name.trim(), cleanEmail, password)
      onAuth(result)
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="auth">
      <form className="auth__card" onSubmit={handleSubmit} noValidate>
        <div className="auth__wordmark">Nimbus Gear</div>
        <p className="auth__tag">Support</p>

        <div className="auth__tabs">
          <button
            type="button"
            className={mode === 'login' ? 'auth__tab auth__tab--active' : 'auth__tab'}
            onClick={() => { setMode('login'); setError(null) }}
          >
            Log in
          </button>
          <button
            type="button"
            className={mode === 'signup' ? 'auth__tab auth__tab--active' : 'auth__tab'}
            onClick={() => { setMode('signup'); setError(null) }}
          >
            Sign up
          </button>
        </div>

        {mode === 'signup' && (
          <input
            type="text"
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoComplete="name"
            required
          />
        )}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="email"
          required
        />

        <div className="auth__field">
          <input
            type={showPassword ? 'text' : 'password'}
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
            required
            minLength={8}
          />
          <button
            type="button"
            className="auth__eye"
            onClick={() => setShowPassword((s) => !s)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? 'Hide' : 'Show'}
          </button>
        </div>

        {mode === 'signup' && <p className="auth__rule">At least 8 characters</p>}

        {error && <div className="auth__error">{error}</div>}

        <button type="submit" className="auth__submit" disabled={busy}>
          {busy ? 'Please wait\u2026' : mode === 'login' ? 'Log in' : 'Create account'}
        </button>
      </form>
    </div>
  )
}