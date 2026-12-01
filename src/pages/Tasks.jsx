/*
  TASKS  ·  address: /tasks
  What you see: all your tasks, with three filters at the top:
    Today    = not done, and due today, earlier, or no date
    Upcoming = not done, and due after today
    Done     = finished

  How it works:
    1. "filter" remembers which pill is selected
    2. tasksFor() picks the tasks for that filter
*/
import { useState } from 'react'
import { useStore, dateKey } from '../data/store'
import TaskCard from '../components/TaskCard'
import EmptyState from '../components/EmptyState'

const FILTERS = ['Today', 'Upcoming', 'Done']

export default function Tasks() {
  const { tasks } = useStore()
  const [filter, setFilter] = useState('Today')

  function tasksFor(name) {
    return tasks.filter((task) => {
      const isDone = Boolean(task.doneAt)
      const isUpcoming = task.due > dateKey() // dates as 'YYYY-MM-DD' compare like words
      if (name === 'Done') return isDone
      if (name === 'Upcoming') return !isDone && isUpcoming
      return !isDone && !isUpcoming // Today
    })
  }

  const shown = tasksFor(filter)

  return (
    <main className="page">
      <h1>Tasks</h1>

      {/* The three filter pills */}
      <div className="chips" role="group" aria-label="Show">
        {FILTERS.map((name) => (
          <button
            key={name}
            className={filter === name ? 'chip on' : 'chip'}
            aria-pressed={filter === name}
            onClick={() => setFilter(name)}
          >
            {name}
          </button>
        ))}
      </div>

      {shown.length > 0 ? (
        <ul className="list">
          {shown.map((task) => <TaskCard key={task.id} task={task} />)}
        </ul>
      ) : filter === 'Done' ? (
        <EmptyState emoji="🏁" title="Nothing done yet" text="Finished tasks show up here." />
      ) : (
        <EmptyState
          emoji="📝"
          title={'No ' + filter.toLowerCase() + ' tasks'}
          text="Add a task and break it into small steps."
          button="New task"
          to="/new"
        />
      )}
    </main>
  )
}
