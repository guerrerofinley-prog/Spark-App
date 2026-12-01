/*
  PROGRESS  ·  address: /progress
  What you see:
    1. Three numbers: day streak, steps this week, tasks done
    2. A bar chart of steps finished on each of the last 7 days

  How it works: "history" in the store has one entry for every step
  you finished, like { date: '2026-12-01' }. This screen counts them.
*/
import { useStore, dateKey } from '../data/store'

export default function Progress() {
  const { tasks, history } = useStore()

  // How many steps were finished on a given day
  function stepsOn(day) {
    return history.filter((entry) => entry.date === dateKey(day)).length
  }

  // The last 7 days, oldest first (6 days ago ... today)
  const week = []
  for (let daysAgo = 6; daysAgo >= 0; daysAgo--) {
    const day = new Date()
    day.setDate(day.getDate() - daysAgo)
    week.push({
      key: dateKey(day),
      letter: day.toLocaleDateString(undefined, { weekday: 'narrow' }), // M, T, W, ...
      steps: stepsOn(day),
    })
  }

  const stepsThisWeek = week.reduce((total, day) => total + day.steps, 0)
  const tasksDone = tasks.filter((task) => task.doneAt).length
  const busiestDay = Math.max(1, ...week.map((day) => day.steps)) // the tallest bar

  // Streak: count back day by day while each day has at least one step.
  // Start from today, or from yesterday if nothing is done yet today.
  let streak = 0
  const day = new Date()
  if (stepsOn(day) === 0) day.setDate(day.getDate() - 1)
  while (stepsOn(day) > 0) {
    streak = streak + 1
    day.setDate(day.getDate() - 1)
  }

  return (
    <main className="page">
      <h1>Progress</h1>

      {/* 1. The three numbers */}
      <div className="row">
        <Stat number={streak} label="day streak" />
        <Stat number={stepsThisWeek} label="steps this week" />
        <Stat number={tasksDone} label="tasks done" />
      </div>

      {/* 2. The chart: each bar's height is its steps compared with the busiest day */}
      <section className="card stack">
        <h2>This week</h2>
        <div className="week-chart" role="img" aria-label={'Steps per day: ' + week.map((d) => d.steps).join(', ')}>
          {week.map((d) => (
            <div key={d.key} className="week-day">
              <span className="small muted">{d.steps > 0 ? d.steps : ''}</span>
              <span className={d.steps > 0 ? 'week-bar on' : 'week-bar'} style={{ height: (d.steps / busiestDay) * 100 + '%' }} />
              <span className="small muted">{d.letter}</span>
            </div>
          ))}
        </div>
      </section>

      <p className="muted small center">Progress, not perfection. One step is a good day.</p>
    </main>
  )
}

// One number box. A small component used only on this screen.
function Stat({ number, label }) {
  return (
    <div className="card stat">
      <p className="stat-number">{number}</p>
      <p className="small muted">{label}</p>
    </div>
  )
}
