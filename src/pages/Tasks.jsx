// Tasks: every task, split into Today / Upcoming / Done.
import { useState } from 'react'
import { useStore, today } from '../data/store'
import TaskCard from '../components/TaskCard'
import EmptyState from '../components/EmptyState'

const FILTERS = ['Today', 'Upcoming', 'Done']

export default function Tasks() {
  const { tasks } = useStore()
  const [filter, setFilter] = useState('Today')

  const shown = tasks.filter((t) => {
    if (filter === 'Done') return t.doneAt
    if (t.doneAt) return false
    const isUpcoming = t.due && t.due > today()
    return filter === 'Upcoming' ? isUpcoming : !isUpcoming
  })

  return (
    <main className="page">
      <h1>Tasks</h1>
      <div className="chips" role="group" aria-label="Show">
        {FILTERS.map((f) => (
          <button key={f} className="chip" aria-pressed={filter === f} onClick={() => setFilter(f)}>{f}</button>
        ))}
      </div>
      {shown.length ? (
        <ul className="list">{shown.map((t) => <TaskCard key={t.id} task={t} />)}</ul>
      ) : (
        <EmptyState
          emoji={filter === 'Done' ? '🏁' : '📝'}
          title={filter === 'Done' ? 'Nothing done yet' : `No ${filter.toLowerCase()} tasks`}
          text={filter === 'Done' ? 'Finished tasks show up here.' : 'Add a task and break it into small steps.'}
          action={filter === 'Done' ? null : 'New task'}
          to="/new"
        />
      )}
    </main>
  )
}
