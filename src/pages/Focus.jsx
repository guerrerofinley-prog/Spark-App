/*
  FOCUS TIMER  ·  address: /focus/<id>
  What you see: the next step of a task, a round countdown timer,
  minute choices, Start/Pause, and "I did this step".

  How it works:
    1. secondsLeft starts at the chosen minutes x 60
    2. While running, a timer takes 1 off secondsLeft every second
    3. At 0, you go to the Break screen
    4. "I did this step" ticks it; the timer keeps going for the next step
    5. After the last step, you go to the "You did it!" screen

  Try this: add 45 to MINUTE_CHOICES.
*/
import { useEffect, useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { useStore, nextStep } from '../data/store'
import Header from '../components/Header'
import Icon from '../components/Icon'

const MINUTE_CHOICES = [5, 10, 15, 25]

export default function Focus() {
  const { id } = useParams()
  const { tasks, settings, updateSettings, toggleStep } = useStore()
  const navigate = useNavigate()
  const task = tasks.find((t) => t.id === id)

  const [secondsLeft, setSecondsLeft] = useState(settings.focusMinutes * 60)
  const [running, setRunning] = useState(false)

  // The countdown. useEffect runs this whenever "running" changes.
  useEffect(() => {
    if (!running) return
    const timer = setInterval(() => {
      setSecondsLeft((seconds) => Math.max(seconds - 1, 0)) // never below 0
    }, 1000) // 1000 milliseconds = 1 second
    return () => clearInterval(timer) // stop the old timer when paused or leaving
  }, [running])

  // Time's up: go to the Break screen
  useEffect(() => {
    if (secondsLeft === 0) navigate('/break/' + id, { replace: true })
  }, [secondsLeft, id, navigate])

  if (!task) return <Navigate to="/tasks" replace />
  const step = nextStep(task)
  if (!step) return <Navigate to={'/complete/' + task.id} replace />

  function chooseMinutes(minutes) {
    updateSettings({ focusMinutes: minutes }) // remembered for next time
    setSecondsLeft(minutes * 60)
    setRunning(false)
  }

  function finishStep() {
    const stepsLeft = task.steps.filter((s) => !s.done).length
    toggleStep(task.id, step.id)
    if (stepsLeft === 1) navigate('/complete/' + task.id, { replace: true })
  }

  // Turn seconds into "MM:SS", e.g. 905 -> "15:05"
  const minutesText = String(Math.floor(secondsLeft / 60)).padStart(2, '0')
  const secondsText = String(secondsLeft % 60).padStart(2, '0')

  // How far round the ring is coloured: 0 at the start, 360 degrees at the end
  const degrees = (1 - secondsLeft / (settings.focusMinutes * 60)) * 360
  const ringColour = `conic-gradient(var(--accent) ${degrees}deg, var(--surface-2) 0)`

  return (
    <main className="page no-tabs spread">
      <Header title="Focus" />

      <section className="stack center" style={{ alignItems: 'center' }}>
        <p className="muted small">{task.title}</p>
        <h2 className="h-big">{step.text}</h2>

        <div className="timer-ring" style={{ background: ringColour }} role="timer" aria-label={minutesText + ' minutes ' + secondsText + ' seconds left'}>
          <div className="timer-hole">
            <span className="timer-text">{minutesText}:{secondsText}</span>
          </div>
        </div>

        {/* Minute choices are hidden while the timer runs */}
        {!running && (
          <div className="chips" role="group" aria-label="Minutes">
            {MINUTE_CHOICES.map((minutes) => (
              <button
                key={minutes}
                className={settings.focusMinutes === minutes ? 'chip on' : 'chip'}
                aria-pressed={settings.focusMinutes === minutes}
                onClick={() => chooseMinutes(minutes)}
              >
                {minutes} min
              </button>
            ))}
          </div>
        )}
      </section>

      <div className="stack">
        <button className="btn full" onClick={() => setRunning(!running)}>
          <Icon name={running ? 'pause' : 'play'} size={18} /> {running ? 'Pause' : 'Start'}
        </button>
        <button className="btn full outline" onClick={finishStep}>
          <Icon name="check" size={18} /> I did this step
        </button>
      </div>
    </main>
  )
}
