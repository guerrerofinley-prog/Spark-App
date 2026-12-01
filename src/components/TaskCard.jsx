// One task in a list: title, progress bar, and the next step.
import { Link } from 'react-router-dom'
import { percentDone, nextStep } from '../data/store'
import Icon from './Icon'

export default function TaskCard({ task }) {
  const pct = percentDone(task)
  const step = nextStep(task)
  return (
    <li>
      <Link to={`/task/${task.id}`} className="card stack" style={{ textDecoration: 'none', color: 'inherit', gap: 10 }}>
        <div className="row">
          <h2 style={{ fontSize: '1rem' }}>{task.title}</h2>
          <span className="spacer" />
          <Icon name="chevron" size={18} />
        </div>
        <div className="progress-bar" role="progressbar" aria-valuenow={pct} aria-valuemin="0" aria-valuemax="100" aria-label={`${task.title} progress`}>
          <span style={{ width: pct + '%' }} />
        </div>
        <p className="small muted">
          {task.doneAt ? 'Done 🎉' : step ? `Next: ${step.text}` : 'No steps yet'}
          {task.due && !task.doneAt ? ` · Due ${task.due}` : ''}
        </p>
      </Link>
    </li>
  )
}
