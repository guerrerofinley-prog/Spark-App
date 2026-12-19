/*
  FOCUS TIMER  ·  address: /focus/<id>
  What you see: the next step of a task, a round countdown timer,
  minute choices, Start/Pause, and "I did this step".

  How it works:
    1. Start saves the time the timer will reach 0 (endsAt)
    2. While running, secondsLeft is worked out from endsAt twice a second,
       so leaving the screen, a refresh or a sleeping phone loses no time
    3. At 0, you go to the Break screen
    4. "I did this step" ticks it; the timer keeps going for the next step
    5. After the last step, you go to the "You did it!" screen

  Try this: add 45 to MINUTE_CHOICES.
*/
import { useEffect, useRef, useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { useStore, nextStep, loadTimer, saveTimer, clearTimer } from '../data/store'
import Header from '../components/Header'
import Icon from '../components/Icon'

const MINUTE_CHOICES = [5, 10, 15, 25]

export default function Focus() {
  const { id } = useParams()
  const { tasks, settings, updateSettings, toggleStep } = useStore()
  const navigate = useNavigate()
  const task = tasks.find((t) => t.id === id)

  // A timer saved earlier for this task (or null), so it carries on where it was
  const [saved] = useState(() => loadTimer('focus', id))
  // endsAt: when the timer reaches 0 (in milliseconds), or null while paused
  const [endsAt, setEndsAt] = useState(saved ? saved.endsAt : null)
  // pausedLeft: the seconds left while paused
  const [pausedLeft, setPausedLeft] = useState(saved ? saved.left : settings.focusMinutes * 60)
  const [now, setNow] = useState(Date.now())

  const running = endsAt !== null
  const secondsLeft = running ? Math.max(Math.ceil((endsAt - now) / 1000), 0) : pausedLeft
  const lastTick = useRef(0) // when "I did this step" was last tapped

  // The countdown. useEffect runs this whenever "running" changes.
  useEffect(() => {
    if (!running) return
    const update = () => setNow(Date.now())
    update()
    const timer = setInterval(update, 500) // 500 milliseconds = half a second
    document.addEventListener('visibilitychange', update) // back from another app
    return () => { // stop the old timer when paused or leaving
      clearInterval(timer)
      document.removeEventListener('visibilitychange', update)
    }
  }, [running])

  // Remember the timer, so it's still right after leaving or a refresh
  useEffect(() => {
    saveTimer('focus', { taskId: id, endsAt: endsAt, left: pausedLeft })
  }, [id, endsAt, pausedLeft])

  // Time's up: go to the Break screen (the next focus starts fresh)
  useEffect(() => {
    if (secondsLeft === 0) {
      clearTimer('focus')
      clearTimer('break') // so the Break screen starts a new break
      navigate('/break/' + id, { replace: true })
    }
  }, [secondsLeft, id, navigate])

  if (!task) return <Navigate to="/tasks" replace />
  const step = nextStep(task)
  if (!step) return <Navigate to={'/complete/' + task.id} replace />

  function chooseMinutes(minutes) {
    updateSettings({ focusMinutes: minutes }) // remembered for next time
    setPausedLeft(minutes * 60)
    setEndsAt(null)
  }

  function startOrPause() {
    if (running) {
      setPausedLeft(secondsLeft) // pause: keep the seconds left
      setEndsAt(null)
    } else {
      setEndsAt(Date.now() + pausedLeft * 1000) // start: work out when it ends
      setNow(Date.now())
    }
  }

  function finishStep() {
    // A quick double tap would also tick the next step, so ignore a
    // second tap within 1 second (1000 milliseconds) of the last one.
    if (Date.now() - lastTick.current < 1000) return
    lastTick.current = Date.now()
    const stepsLeft = task.steps.filter((s) => !s.done).length
    toggleStep(task.id, step.id)
    if (stepsLeft === 1) {
      clearTimer('focus') // the task is done, so is its timer
      navigate('/complete/' + task.id, { replace: true })
    }
  }

  // Turn seconds into "MM:SS", e.g. 905 -> "15:05"
  const minutesText = String(Math.floor(secondsLeft / 60)).padStart(2, '0')
  const secondsText = String(secondsLeft % 60).padStart(2, '0')

  // How far round the ring is coloured: 0 at the start, 360 degrees at the end
  const degrees = Math.max(1 - secondsLeft / (settings.focusMinutes * 60), 0) * 360
  const ringColour = `conic-gradient(var(--accent) ${degrees}deg, var(--surface-2) 0)`

  return (
    <main className="page no-tabs spread">
      <Header title="Focus" />

      <section className="stack center" style={{ alignItems: 'center' }}>
        <p className="muted small">{task.title}</p>
        {/* aria-live: a screen reader reads the new step out after "I did this step" */}
        <h2 className="h-big" aria-live="polite">{step.text}</h2>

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
        <button className="btn full" onClick={startOrPause}>
          <Icon name={running ? 'pause' : 'play'} size={18} /> {running ? 'Pause' : 'Start'}
        </button>
        <button className="btn full outline" onClick={finishStep}>
          <Icon name="check" size={18} /> I did this step
        </button>
      </div>
    </main>
  )
}
