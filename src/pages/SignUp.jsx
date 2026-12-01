/*
  CREATE ACCOUNT  ·  address: /signup
  What you see: a form for first name, email and password.

  FOR NOW: only the first name is saved, on this device.
  Email and password are NOT saved anywhere. Real accounts need a
  backend (a server), which is a later step.

  How it works:
    1. "name" remembers what's typed in the First name box
    2. On submit: save the name, mark Welcome as finished, go Home
*/
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useStore } from '../data/store'
import Header from '../components/Header'

export default function SignUp() {
  const [name, setName] = useState('')
  const { updateSettings } = useStore()
  const navigate = useNavigate()

  function handleSubmit(event) {
    event.preventDefault() // stop the browser reloading the page (what forms do by default)
    updateSettings({ name: name.trim(), onboarded: true })
    navigate('/', { replace: true })
  }

  return (
    <main className="page no-tabs">
      <Header title="Create account" />

      <form className="stack" onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="name">First name</label>
          {/* value + onChange: React keeps "name" and the box in sync */}
          <input id="name" className="input" value={name} onChange={(e) => setName(e.target.value)} required />
        </div>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input id="email" className="input" type="email" />
        </div>
        <div className="field">
          <label htmlFor="password">Password</label>
          <input id="password" className="input" type="password" />
        </div>
        <p className="small muted">Accounts are coming soon. For now your tasks stay on this device.</p>
        <button className="btn full" type="submit">Create account</button>
      </form>

      <p className="center small">Have an account? <Link to="/login">Log in</Link></p>
    </main>
  )
}
