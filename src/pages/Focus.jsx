// Focus: a countdown timer for the next step of a task.
// When time is up you go to a Break. Ticking the step moves you on.
import { useEffect, useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { useStore, nextStep } from '../data/store'
import Header from '../components/Header'
import Icon from '../components/Icon'

const CHOICES = [5, 10, 15, 25]

export default function Focus() {
  const { id } = useParams()
  const { tasks, settings, updateSettings, toggleStep } = useStore()
  const navigate = useNavigate()
  const task = tasks.find((t) => t.id === id)
  const [secondsLeft, setSecondsLeft] = useState(settings.focusMinutes * 60)
  const [running, setRunning] = useState(false)

  // Count down once a second while running
  useEffect(() => {
    if (!running) return
    const timer = setInterval(() => setSecondsLeft((s) => Math.max(s - 1, 0)), 1000)
    return () => clearInterval(timer)
  }, [running])

  // Time's up: go to the break screen
  useEffect(() => {
    if (secondsLeft === 0) navigate(`/break/${id}`, { replace: true })
  }, [secondsLeft, id, navigate])

  if (!task) return <Navigate to="/tasks" replace />
  const step = nextStep(task)
  if (!step) return <Navigate to={`/complete/${task.id}`} replace />

  const pick = (m) => {
    updateSettings({ focusMinutes: m })
    setSecondsLeft(m * 60)
    setRunning(false)
  }

  const doneStep = () => {
    const lastOne = task.steps.filter((s) => !s.done).length === 1
    toggleStep(task.id, step.id)
    if (lastOne) navigate(`/complete/${task.id}`, { replace: true })
  }

  const total = settings.focusMinutes * 60
  const pct = 1 - secondsLeft / total
  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0')
  const ss = String(secondsLeft % 60).padStart(2, '0')

  return (
    <main className="page no-tabs" style={{ justifyContent: 'space-between' }}>
      <Header title="Focus" />

      <section className="center stack" style={{ alignItems: 'center', gap: 20 }}>
        <p className="muted small">{task.title}</p>
        <h2 style={{ fontSize: '1.35rem', maxWidth: 320 }}>{step.text}</h2>
        <div
          role="timer"
          aria-label={`${mm} minutes ${ss} seconds left`}
          style={{
            width: 220, height: 220, borderRadius: 999, display: 'grid', placeItems: 'center',
            background: `conic-gradient(var(--accent) ${pct * 360}deg, var(--surface-2) 0)`,
          }}
        >
          <div style={{ width: 190, height: 190, borderRadius: 999, background: 'var(--bg)', display: 'grid', placeItems: 'center' }}>
            <span style={{ fontSize: '2.75rem', fontWeight: 700, fontVariantNumeric: 'tabular-nums' }}>{mm}:{ss}</span>
          </div>
        </div>
        {!running && (
          <div className="chips" role="group" aria-label="Minutes" style={{ justifyContent: 'center' }}>
            {CHOICES.map((m) => (
              <button key={m} className="chip" aria-pressed={settings.focusMinutes === m} onClick={() => pick(m)}>{m} min</button>
            ))}
          </div>
        )}
      </section>

      <div className="stack">
        <button className="btn block" onClick={() => setRunning(!running)}>
          <Icon name={running ? 'pause' : 'play'} size={18} /> {running ? 'Pause' : 'Start'}
        </button>
        <button className="btn block outline" onClick={doneStep}><Icon name="check" size={18} /> I did this step</button>
      </div>
    </main>
  )
}
