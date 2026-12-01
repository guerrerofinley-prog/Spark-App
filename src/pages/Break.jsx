/*
  BREAK  ·  address: /break/<id>
  What you see: a short rest timer and an idea for the break.
  Opens by itself when the Focus timer reaches 0.

  How it works: the same countdown as Focus.jsx, but it starts straight away.

  Try this: add your own ideas to BREAK_IDEAS.
*/
import { useEffect, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { useStore } from '../data/store'

const BREAK_IDEAS = [
  'Stretch your arms up high',
  'Drink some water',
  'Look out of a window',
  'Take five slow breaths',
]

export default function Break() {
  const { id } = useParams()
  const { settings, tasks } = useStore()
  const [secondsLeft, setSecondsLeft] = useState(settings.breakMinutes * 60)

  // Pick one idea at random when the screen opens
  const [idea] = useState(() => BREAK_IDEAS[Math.floor(Math.random() * BREAK_IDEAS.length)])

  // Count down once a second
  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((seconds) => Math.max(seconds - 1, 0))
    }, 1000)
    return () => clearInterval(timer)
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

      <div className="stack full-width">
        <Link className="btn full" to={'/focus/' + id} replace>
          {secondsLeft === 0 ? 'Back to focus' : 'Skip break'}
        </Link>
        <Link className="btn full grey" to="/" replace>Stop for now</Link>
      </div>
    </main>
  )
}
