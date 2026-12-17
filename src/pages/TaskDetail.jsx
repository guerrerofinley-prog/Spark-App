/*
  ONE TASK  ·  address: /task/<id>
  What you see: the task's steps to tick off, a progress bar, and buttons:
  Start focus, Mark whole task done, Delete. The pencil (top right) edits it.

  How it works:
    1. useParams() reads the task's id from the address
    2. We find that task in the store
    3. Ticking the last step opens the "You did it!" screen
*/
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { useStore, percentDone, nextStep, formatDue, isOverdue } from '../data/store'
import Header from '../components/Header'
import Icon from '../components/Icon'
import ProgressBar from '../components/ProgressBar'

export default function TaskDetail() {
  const { id } = useParams()
  const { tasks, toggleStep, completeTask, deleteTask } = useStore()
  const navigate = useNavigate()

  const task = tasks.find((t) => t.id === id)
  if (!task) return <Navigate to="/tasks" replace /> // no such task (maybe deleted)

  const percent = percentDone(task)
  const stepsLeft = task.steps.filter((step) => !step.done).length

  function tick(step) {
    toggleStep(task.id, step.id)
    const wasLastStep = !step.done && stepsLeft === 1
    if (wasLastStep) navigate('/complete/' + task.id)
  }

  function finishAll() {
    completeTask(task.id)
    navigate('/complete/' + task.id)
  }

  function remove() {
    // confirm() shows the browser's OK / Cancel box
    if (confirm('Delete "' + task.title + '"?')) {
      deleteTask(task.id)
      navigate('/tasks', { replace: true })
    }
  }

  const editButton = (
    <Link to={'/task/' + task.id + '/edit'} className="icon-btn" aria-label="Edit task">
      <Icon name="edit" size={20} />
    </Link>
  )

  return (
    <main className="page no-tabs">
      <Header title={task.title} right={editButton} />

      <div className="stack">
        <ProgressBar percent={percent} label="Task progress" />
        <p className={isOverdue(task) ? 'small overdue' : 'small muted'}>
          {percent}% done{task.due ? ' · Due ' + formatDue(task.due) : ''}{isOverdue(task) ? ' (overdue)' : ''}
        </p>
      </div>

      {task.steps.length === 0 && <p className="muted">No steps yet. Tap the pencil to add some.</p>}

      <ul className="list">
        {task.steps.map((step) => (
          <li key={step.id} className={step.done ? 'card row step done' : 'card row step'}>
            <button
              className={step.done ? 'check on' : 'check'}
              role="checkbox"
              aria-checked={step.done}
              aria-label={step.text}
              onClick={() => tick(step)}
            >
              {step.done && <Icon name="check" size={16} />}
            </button>
            <span>{step.text}</span>
          </li>
        ))}
      </ul>

      <div className="stack">
        {nextStep(task) && (
          <Link className="btn full" to={'/focus/' + task.id}>
            <Icon name="play" size={18} /> Start focus
          </Link>
        )}
        {!task.doneAt && (
          <button className="btn full outline" onClick={finishAll}>Mark whole task done</button>
        )}
        <button className="btn full danger" onClick={remove}>
          <Icon name="trash" size={18} /> Delete task
        </button>
      </div>
    </main>
  )
}
