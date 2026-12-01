// Break: a short rest after a focus session.
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useStore } from '../data/store'

const IDEAS = ['Stretch your arms up high', 'Drink some water', 'Look out of a window', 'Take five slow breaths']

export default function Break() {
  const { id } = useParams()
  const { settings } = useStore()
  const [secondsLeft, setSecondsLeft] = useState(settings.breakMinutes * 60)
  const [idea] = useState(() => IDEAS[Math.floor(Math.random() * IDEAS.length)])

  useEffect(() => {
    const timer = setInterval(() => setSecondsLeft((s) => Math.max(s - 1, 0)), 1000)
    return () => clearInterval(timer)
  }, [])

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0')
  const ss = String(secondsLeft % 60).padStart(2, '0')

  return (
    <main className="page no-tabs center" style={{ justifyContent: 'center', alignItems: 'center', gap: 24 }}>
      <div style={{ fontSize: 56 }} aria-hidden="true">🌿</div>
      <h1>Break time</h1>
      <p className="muted">{idea}</p>
      <p role="timer" style={{ fontSize: '2.5rem', fontWeight: 700, fontVariantNumeric: 'tabular-nums' }}>{mm}:{ss}</p>
      <div className="stack" style={{ width: '100%' }}>
        <Link className="btn block" to={`/focus/${id}`} replace>{secondsLeft === 0 ? 'Back to focus' : 'Skip break'}</Link>
        <Link className="btn block ghost" to="/" replace>Stop for now</Link>
      </div>
    </main>
  )
}
