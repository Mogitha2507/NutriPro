import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { api } from '../services/api'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const navigate = useNavigate()
  const { login, logout } = useAuth()
  const { state } = useLocation()
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit(e) {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      logout()
      const data = await api('/login', Object.fromEntries(new FormData(e.target)))
      // The backend sends status 200 for wrong passwords too, so check for the token
      if (!data.Token) throw new Error(data.message || data.Message || 'Login failed')
      login(data.Token)
      navigate('/dashboard')
    } catch (err) {
      setError(err.message)
    }
    setBusy(false)
  }

  return (
    <div className="auth">
      <form className="card" onSubmit={submit}>
        <h1>🥗 Nutrify</h1>
        <p>Log in to track your nutrition.</p>
        {state?.message && <p className="success">{state.message}</p>}
        <label>Email<input name="email" type="email" required /></label>
        <label>Password<input name="password" type="password" required /></label>
        {error && <p className="error">{error}</p>}
        <button disabled={busy}>{busy ? 'Logging in…' : 'Log in'}</button>
        <p>New here? <Link to="/register">Create an account</Link></p>
      </form>
    </div>
  )
}
