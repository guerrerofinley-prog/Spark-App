// Complete: the "you did it" screen when every step is ticked.
import { Link, useParams } from 'react-router-dom'
import { useStore } from '../data/store'

export default function Complete() {
  const { id } = useParams()
  const { tasks } = useStore()
  const task = tasks.find((t) => t.id === id)

  return (
    <main className="page no-tabs center" style={{ justifyContent: 'center', alignItems: 'center', gap: 20 }}>
      <div className="card accent" style={{ width: 140, height: 140, borderRadius: 999, display: 'grid', placeItems: 'center', fontSize: 64 }} aria-hidden="true">🎉</div>
      <h1>You did it!</h1>
      <p className="muted">{task ? `"${task.title}" is done.` : 'Task done.'} Every small step counts.</p>
      <div className="stack" style={{ width: '100%' }}>
        <Link className="btn block" to="/" replace>Back home</Link>
        <Link className="btn block ghost" to="/progress" replace>See my progress</Link>
      </div>
    </main>
  )
}
