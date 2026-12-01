// Progress: steps done this week, tasks finished, and your streak.
import { useStore, today } from '../data/store'

export default function Progress() {
  const { tasks, history } = useStore()

  // The last 7 days, oldest first
  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date()
    d.setDate(d.getDate() - (6 - i))
    const key = today(d)
    return { key, label: d.toLocaleDateString(undefined, { weekday: 'narrow' }), count: history.filter((h) => h.date === key).length }
  })
  const max = Math.max(1, ...days.map((d) => d.count))
  const weekSteps = days.reduce((sum, d) => sum + d.count, 0)
  const finished = tasks.filter((t) => t.doneAt).length

  // Streak: how many days in a row (ending today or yesterday) had at least one step
  const active = new Set(history.map((h) => h.date))
  let streak = 0
  const d = new Date()
  if (!active.has(today(d))) d.setDate(d.getDate() - 1)
  while (active.has(today(d))) {
    streak++
    d.setDate(d.getDate() - 1)
  }

  return (
    <main className="page">
      <h1>Progress</h1>

      <div className="row" style={{ gap: 10 }}>
        <Stat value={streak} label={streak === 1 ? 'day streak' : 'day streak'} />
        <Stat value={weekSteps} label="steps this week" />
        <Stat value={finished} label="tasks done" />
      </div>

      <section className="card stack">
        <h2>This week</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', alignItems: 'end', gap: 8, height: 140 }} role="img" aria-label={`Steps per day: ${days.map((x) => x.count).join(', ')}`}>
          {days.map((day) => (
            <div key={day.key} className="stack" style={{ alignItems: 'center', gap: 6, height: '100%', justifyContent: 'flex-end' }}>
              <span className="small muted">{day.count || ''}</span>
              <span style={{ width: '100%', maxWidth: 28, height: `${(day.count / max) * 100}%`, minHeight: 4, borderRadius: 8, background: day.count ? 'var(--accent)' : 'var(--surface-2)' }} />
              <span className="small muted">{day.label}</span>
            </div>
          ))}
        </div>
      </section>

      <p className="muted small center">Progress, not perfection. One step is a good day.</p>
    </main>
  )
}

function Stat({ value, label }) {
  return (
    <div className="card center" style={{ flex: 1, padding: 14 }}>
      <p style={{ fontSize: '1.75rem', fontWeight: 700 }}>{value}</p>
      <p className="small muted">{label}</p>
    </div>
  )
}
