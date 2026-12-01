// One task: its steps to tick off, plus Start focus, Edit and Delete.
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { useStore, percentDone, nextStep } from '../data/store'
import Header from '../components/Header'
import Icon from '../components/Icon'

export default function TaskDetail() {
  const { id } = useParams()
  const { tasks, toggleStep, completeTask, deleteTask } = useStore()
  const navigate = useNavigate()
  const task = tasks.find((t) => t.id === id)
  if (!task) return <Navigate to="/tasks" replace />

  const pct = percentDone(task)
  const step = nextStep(task)

  const onToggle = (stepId) => {
    const s = task.steps.find((x) => x.id === stepId)
    const lastOne = !s.done && task.steps.filter((x) => !x.done).length === 1
    toggleStep(task.id, stepId)
    if (lastOne) navigate(`/complete/${task.id}`)
  }

  const remove = () => {
    if (confirm(`Delete "${task.title}"?`)) {
      deleteTask(task.id)
      navigate('/tasks', { replace: true })
    }
  }

  return (
    <main className="page no-tabs">
      <Header
        title={task.title}
        right={<Link to={`/task/${task.id}/edit`} className="icon-btn" aria-label="Edit steps"><Icon name="edit" size={20} /></Link>}
      />

      <div className="stack" style={{ gap: 6 }}>
        <div className="progress-bar" role="progressbar" aria-valuenow={pct} aria-valuemin="0" aria-valuemax="100" aria-label="Task progress"><span style={{ width: pct + '%' }} /></div>
        <p className="small muted">{pct}% done{task.due ? ` · Due ${task.due}` : ''}</p>
      </div>

      {task.steps.length ? (
        <ul className="list">
          {task.steps.map((s) => (
            <li key={s.id} className="card row" style={{ opacity: s.done ? 0.6 : 1 }}>
              <button className="check" role="checkbox" aria-checked={s.done} onClick={() => onToggle(s.id)} aria-label={s.text}>
                {s.done && <Icon name="check" size={16} />}
              </button>
              <span style={{ textDecoration: s.done ? 'line-through' : 'none' }}>{s.text}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="muted">No steps yet. Tap the pencil to add some.</p>
      )}

      <div className="stack">
        {step && <Link className="btn block" to={`/focus/${task.id}`}><Icon name="play" size={18} /> Start focus</Link>}
        {!task.doneAt && (
          <button className="btn block outline" onClick={() => { completeTask(task.id); navigate(`/complete/${task.id}`) }}>Mark whole task done</button>
        )}
        <button className="btn block danger" onClick={remove}><Icon name="trash" size={18} /> Delete task</button>
      </div>
    </main>
  )
}
