/*
  TASK CARD: one task in a list: its title, a progress bar, and the next step.
  Tapping it opens the task.

  Use it like this:   <TaskCard task={task} />
  Used by: Home.jsx and Tasks.jsx
*/
import { Link } from 'react-router-dom'
import { nextStep, percentDone, formatDue, isOverdue } from '../data/store'
import Icon from './Icon'
import ProgressBar from './ProgressBar'

export default function TaskCard({ task }) {
  const step = nextStep(task)

  // The grey line under the bar: "Done", the next step, or "No steps yet"
  let note = 'No steps yet'
  if (task.doneAt) note = 'Done 🎉'
  else if (step) note = 'Next: ' + step.text
  if (task.due && !task.doneAt) note += ' · Due ' + formatDue(task.due)
  if (isOverdue(task)) note += ' (overdue)'

  return (
    <li>
      <Link to={'/task/' + task.id} className="card link">
        <div className="row">
          <h2 className="h-card">{task.title}</h2>
          <span className="spacer" />
          <Icon name="chevron" size={18} />
        </div>
        <ProgressBar percent={percentDone(task)} label={task.title + ' progress'} />
        <p className={isOverdue(task) ? 'small overdue' : 'small muted'}>{note}</p>
      </Link>
    </li>
  )
}
