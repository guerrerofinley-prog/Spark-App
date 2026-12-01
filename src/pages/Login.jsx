/*
  LOG IN  ·  address: /login
  What you see: email and password boxes.

  FOR NOW: this just lets you in. Nothing is checked or saved.
  Real log in needs a backend (a server), which is a later step.
*/
import { Link, useNavigate } from 'react-router-dom'
import { useStore } from '../data/store'
import Header from '../components/Header'

export default function Login() {
  const { updateSettings } = useStore()
  const navigate = useNavigate()

  function handleSubmit(event) {
    event.preventDefault() // stop the browser reloading the page
    updateSettings({ onboarded: true })
    navigate('/', { replace: true })
  }

  return (
    <main className="page no-tabs">
      <Header title="Log in" />

      <form className="stack" onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input id="email" className="input" type="email" />
        </div>
        <div className="field">
          <label htmlFor="password">Password</label>
          <input id="password" className="input" type="password" />
        </div>
        <p className="small muted">Accounts are coming soon. For now your tasks stay on this device.</p>
        <button className="btn full" type="submit">Log in</button>
      </form>

      <p className="center small">New here? <Link to="/signup">Create account</Link></p>
    </main>
  )
}
