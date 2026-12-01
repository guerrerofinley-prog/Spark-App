// Home: quick-start row (like Instagram stories), your next step, and today's tasks.
import { Link, useNavigate } from 'react-router-dom'
import { useStore, nextStep, today } from '../data/store'
import { templates } from '../data/templates'
import TaskCard from '../components/TaskCard'
import EmptyState from '../components/EmptyState'
import Icon from '../components/Icon'

export default function Home() {
  const { settings, tasks, addTask } = useStore()
  const navigate = useNavigate()
  const open = tasks.filter((t) => !t.doneAt)
  const current = open[0]
  const step = current && nextStep(current)
  const todays = open.filter((t) => !t.due || t.due <= today())

  const quickStart = (tpl) => {
    const task = addTask({ title: tpl.title, steps: tpl.steps })
    navigate(`/task/${task.id}`)
  }

  return (
    <main className="page">
      <header className="row">
        <div>
          <p className="muted small">{greeting()}</p>
          <h1>{settings.name ? `Hi, ${settings.name}` : 'Hi there'}</h1>
        </div>
        <span className="spacer" />
        <Link to="/notifications" className="icon-btn" aria-label="Notifications"><Icon name="bell" /></Link>
      </header>

      <section aria-label="Quick start">
        <h2 className="sr-only">Quick start</h2>
        <ul className="list stories">
          {templates.map((tpl) => (
            <li key={tpl.id}>
              <button onClick={() => quickStart(tpl)} className="story">
                <span className="story-circle" aria-hidden="true">{tpl.emoji}</span>
                <span className="small">{tpl.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      {current && step ? (
        <section className="card accent stack" aria-label="Your next step">
          <p className="small muted">Next step · {current.title}</p>
          <h2>{step.text}</h2>
          <Link className="btn block" to={`/focus/${current.id}`}><Icon name="play" size={18} /> Start focus</Link>
        </section>
      ) : null}

      <section className="stack">
        <div className="row">
          <h2>Today</h2>
          <span className="spacer" />
          <Link to="/tasks" className="small">See all</Link>
        </div>
        {todays.length ? (
          <ul className="list">{todays.slice(0, 5).map((t) => <TaskCard key={t.id} task={t} />)}</ul>
        ) : (
          <EmptyState emoji="🌱" title="Nothing for today" text="Tap a circle above to start fast, or make your own task." action="New task" to="/new" />
        )}
      </section>
    </main>
  )
}

function greeting() {
  const h = new Date().getHours()
  if (h < 12) return 'Good morning'
  if (h < 18) return 'Good afternoon'
  return 'Good evening'
}
