// Log in.
// FOR NOW: this just lets you in. Nothing is checked or stored.
// Real log in needs a backend (a later step).
import { Link, useNavigate } from 'react-router-dom'
import { useStore } from '../data/store'
import Header from '../components/Header'

export default function Login() {
  const { updateSettings } = useStore()
  const navigate = useNavigate()

  const submit = (e) => {
    e.preventDefault()
    updateSettings({ onboarded: true })
    navigate('/', { replace: true })
  }

  return (
    <main className="page no-tabs">
      <Header title="Log in" />
      <form className="stack" onSubmit={submit} style={{ gap: 16 }}>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input id="email" className="input" type="email" autoComplete="email" />
        </div>
        <div className="field">
          <label htmlFor="password">Password</label>
          <input id="password" className="input" type="password" autoComplete="current-password" />
        </div>
        <p className="small muted">Accounts are coming soon. For now your tasks stay on this device.</p>
        <button className="btn block" type="submit">Log in</button>
      </form>
      <p className="center small">New here? <Link to="/signup">Create account</Link></p>
    </main>
  )
}
