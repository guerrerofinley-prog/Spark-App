/*
  HOME  ·  address: /
  What you see (top to bottom):
    1. A greeting with your name, and a bell for Notifications
    2. Quick-start circles (like Instagram stories): tap one to start a ready-made task
    3. "Next step" card: the next step of your newest unfinished task
    4. Today: up to 5 tasks due today or with no date

  Try this: change the greeting words, or add a circle in data/templates.js.
*/
import { Link, useNavigate } from 'react-router-dom'
import { useStore, nextStep, dateKey } from '../data/store'
import { templates } from '../data/templates'
import TaskCard from '../components/TaskCard'
import EmptyState from '../components/EmptyState'
import Icon from '../components/Icon'

export default function Home() {
  const { settings, tasks, addTask } = useStore()
  const navigate = useNavigate()

  const unfinished = tasks.filter((task) => !task.doneAt)
  const newest = unfinished[0]                  // new tasks go to the top of the list
  const step = newest ? nextStep(newest) : null
  // "Today" = no due date, or due today or earlier
  const todays = unfinished.filter((task) => !task.due || task.due <= dateKey())

  // Tap a circle: make the task, then open it
  function startTemplate(template) {
    const task = addTask({ title: template.title, steps: template.steps })
    navigate('/task/' + task.id)
  }

  return (
    <main className="page">
      {/* 1. Greeting */}
      <header className="row">
        <div>
          <p className="muted small">{greeting()}</p>
          <h1>{settings.name ? 'Hi, ' + settings.name : 'Hi there'}</h1>
        </div>
        <span className="spacer" />
        <Link to="/notifications" className="icon-btn" aria-label="Notifications">
          <Icon name="bell" />
        </Link>
      </header>

      {/* 2. Quick-start circles */}
      <ul className="stories" aria-label="Quick start">
        {templates.map((template) => (
          <li key={template.id}>
            <button className="story" onClick={() => startTemplate(template)}>
              <span className="story-circle" aria-hidden="true">{template.emoji}</span>
              <span className="small">{template.label}</span>
            </button>
          </li>
        ))}
      </ul>

      {/* 3. Next step (only if there is one) */}
      {step && (
        <section className="card highlight stack">
          <p className="small muted">Next step · {newest.title}</p>
          <h2>{step.text}</h2>
          <Link className="btn full" to={'/focus/' + newest.id}>
            <Icon name="play" size={18} /> Start focus
          </Link>
        </section>
      )}

      {/* 4. Today's tasks, or an empty message */}
      <section className="stack">
        <div className="row">
          <h2>Today</h2>
          <span className="spacer" />
          <Link to="/tasks" className="small">See all</Link>
        </div>

        {todays.length > 0 ? (
          <ul className="list">
            {todays.slice(0, 5).map((task) => <TaskCard key={task.id} task={task} />)}
          </ul>
        ) : (
          <EmptyState
            emoji="🌱"
            title="Nothing for today"
            text="Tap a circle above to start fast, or make your own task."
            button="New task"
            to="/new"
          />
        )}
      </section>
    </main>
  )
}

// "Good morning" before 12:00, "Good afternoon" before 18:00, then "Good evening"
function greeting() {
  const hour = new Date().getHours()
  if (hour < 12) return 'Good morning'
  if (hour < 18) return 'Good afternoon'
  return 'Good evening'
}
