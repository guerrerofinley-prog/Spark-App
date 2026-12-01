// Onboarding: three short screens the first time someone opens the app.
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useStore } from '../data/store'

const slides = [
  { emoji: '✨', title: 'Start anything', text: 'Big tasks feel smaller when you only see the next step.' },
  { emoji: '🪜', title: 'One step at a time', text: 'Break a task into tiny steps. Tick them off as you go.' },
  { emoji: '⏱️', title: 'Focus, then rest', text: 'A short timer helps you start. A break is part of the plan.' },
]

export default function Welcome() {
  const [i, setI] = useState(0)
  const { updateSettings } = useStore()
  const navigate = useNavigate()
  const slide = slides[i]
  const last = i === slides.length - 1

  const skip = () => {
    updateSettings({ onboarded: true })
    navigate('/', { replace: true })
  }

  return (
    <main className="page no-tabs" style={{ justifyContent: 'space-between' }}>
      <div className="row">
        <span className="spacer" />
        <button className="btn ghost" onClick={skip}>Skip</button>
      </div>

      <section className="center stack" style={{ alignItems: 'center', gap: 16 }} aria-live="polite">
        <div className="card accent" style={{ width: 120, height: 120, borderRadius: 40, display: 'grid', placeItems: 'center', fontSize: 56 }} aria-hidden="true">
          {slide.emoji}
        </div>
        <h1>{slide.title}</h1>
        <p className="muted" style={{ maxWidth: 300 }}>{slide.text}</p>
        <div className="row" style={{ gap: 6 }} aria-label={`Screen ${i + 1} of ${slides.length}`}>
          {slides.map((_, n) => (
            <span key={n} style={{ width: n === i ? 22 : 8, height: 8, borderRadius: 8, background: n === i ? 'var(--accent)' : 'var(--surface-2)' }} />
          ))}
        </div>
      </section>

      <div className="stack">
        {last ? (
          <>
            <Link className="btn block" to="/signup">Create account</Link>
            <Link className="btn block outline" to="/login">I already have an account</Link>
          </>
        ) : (
          <button className="btn block" onClick={() => setI(i + 1)}>Next</button>
        )}
      </div>
    </main>
  )
}
