/*
  YOU DID IT!  ·  address: /complete/<id>
  What you see: a celebration when every step of a task is ticked.

  This is the shortest screen: a good one to read first.
  Try this: change "You did it!" to your own words, save, and finish a task.
*/
import { Link, useParams } from 'react-router-dom'
import { useStore } from '../data/store'

export default function Complete() {
  const { id } = useParams()
  const { tasks } = useStore()
  const task = tasks.find((t) => t.id === id)

  return (
    <main className="page no-tabs centered">
      <div className="big-emoji round" aria-hidden="true">🎉</div>
      <h1>You did it!</h1>
      <p className="muted">
        {task ? '"' + task.title + '" is done.' : 'Task done.'} Every small step counts.
      </p>

      <div className="stack full-width">
        <Link className="btn full" to="/" replace>Back home</Link>
        <Link className="btn full grey" to="/progress" replace>See my progress</Link>
      </div>
    </main>
  )
}
