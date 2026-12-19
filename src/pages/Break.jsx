/*
  BREAK  ·  address: /break/<id>
  What you see: a short rest timer and an idea for the break.
  Opens by itself when the Focus timer reaches 0.

  How it works: the same countdown as Focus.jsx (worked out from an end
  time), but it starts straight away.

  Try this: add your own ideas to BREAK_IDEAS.
*/
import { useEffect, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { useStore, loadTimer, saveTimer, clearTimer } from '../data/store'

const BREAK_IDEAS = [
  'Stretch your arms up high',
  'Drink some water',
  'Look out of a window',
  'Take five slow breaths',
]

export default function Break() {
  const { id } = useParams()
  const { settings, tasks } = useStore()
  // When the break ends (in milliseconds). A break already running for this
  // task carries on; otherwise a new one starts now.
  const [endsAt] = useState(() => {
    const saved = loadTimer('break', id)
    return saved ? saved.endsAt : Date.now() + settings.breakMinutes * 60 * 1000
  })
  const [now, setNow] = useState(Date.now())
  const secondsLeft = Math.max(Math.ceil((endsAt - now) / 1000), 0)

  // The screen-reader message is filled in just after the screen opens, so it is read out
  const [opened, setOpened] = useState(false)
  useEffect(() => setOpened(true), [])

  // Pick one idea at random when the screen opens
  const [idea] = useState(() => BREAK_IDEAS[Math.floor(Math.random() * BREAK_IDEAS.length)])

  // Remember the break, so leaving the screen or a refresh loses no time
  useEffect(() => {
    saveTimer('break', { taskId: id, endsAt: endsAt, left: 0 })
  }, [id, endsAt])

  // Work out the seconds left twice a second, and when coming back from another app
  useEffect(() => {
    const update = () => setNow(Date.now())
    const timer = setInterval(update, 500)
    document.addEventListener('visibilitychange', update)
    return () => {
      clearInterval(timer)
      document.removeEventListener('visibilitychange', update)
    }
  }, [])

  // No such task (maybe deleted)? Go to the task list.
  if (!tasks.some((task) => task.id === id)) return <Navigate to="/tasks" replace />

  const minutesText = String(Math.floor(secondsLeft / 60)).padStart(2, '0')
  const secondsText = String(secondsLeft % 60).padStart(2, '0')

  return (
    <main className="page no-tabs centered">
      <div className="emoji-lg" aria-hidden="true">🌿</div>
      <h1>Break time</h1>
      <p className="muted">{idea}</p>
      <p className="timer-text" role="timer">{minutesText}:{secondsText}</p>
      {/* Read out by screen readers when the focus timer ends and when the break ends */}
      <p className="sr-only" role="status">
        {!opened ? '' : secondsLeft === 0 ? 'Break is over. Back to focus when you are ready.' : 'Focus time is up. Break time.'}
      </p>

      <div className="stack full-width">
        <Link className="btn full" to={'/focus/' + id} replace onClick={() => clearTimer('break')}>
          {secondsLeft === 0 ? 'Back to focus' : 'Skip break'}
        </Link>
        <Link className="btn full grey" to="/" replace onClick={() => clearTimer('break')}>Stop for now</Link>
      </div>
    </main>
  )
}
