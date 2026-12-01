// Create account.
// FOR NOW: only your first name is saved, on this phone. Email and password
// are NOT stored anywhere yet. Real accounts need a backend (a later step).
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useStore } from '../data/store'
import Header from '../components/Header'

export default function SignUp() {
  const { updateSettings } = useStore()
  const navigate = useNavigate()
  const [name, setName] = useState('')

  const submit = (e) => {
    e.preventDefault()
    updateSettings({ name: name.trim(), onboarded: true })
    navigate('/', { replace: true })
  }

  return (
    <main className="page no-tabs">
      <Header title="Create account" />
      <form className="stack" onSubmit={submit} style={{ gap: 16 }}>
        <div className="field">
          <label htmlFor="name">First name</label>
          <input id="name" className="input" value={name} onChange={(e) => setName(e.target.value)} autoComplete="given-name" required />
        </div>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input id="email" className="input" type="email" autoComplete="email" />
        </div>
        <div className="field">
          <label htmlFor="password">Password</label>
          <input id="password" className="input" type="password" autoComplete="new-password" minLength={8} />
        </div>
        <p className="small muted">Accounts are coming soon. For now your tasks stay on this device.</p>
        <button className="btn block" type="submit">Create account</button>
      </form>
      <p className="center small">Have an account? <Link to="/login">Log in</Link></p>
    </main>
  )
}
