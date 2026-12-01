// Edit a task: change the title, due date and steps, or move steps up and down.
import { useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { useStore } from '../data/store'
import Header from '../components/Header'
import Icon from '../components/Icon'

export default function EditSteps() {
  const { id } = useParams()
  const { tasks, updateTask } = useStore()
  const navigate = useNavigate()
  const task = tasks.find((t) => t.id === id)
  const [title, setTitle] = useState(task?.title ?? '')
  const [due, setDue] = useState(task?.due ?? '')
  const [steps, setSteps] = useState(task?.steps ?? [])
  if (!task) return <Navigate to="/tasks" replace />

  const change = (i, text) => setSteps(steps.map((s, n) => (n === i ? { ...s, text } : s)))
  const remove = (i) => setSteps(steps.filter((_, n) => n !== i))
  const move = (i, by) => {
    const j = i + by
    if (j < 0 || j >= steps.length) return
    const copy = [...steps]
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
    setSteps(copy)
  }
  const add = () => setSteps([...steps, { id: Math.random().toString(36).slice(2, 10), text: '', done: false }])

  const save = (e) => {
    e.preventDefault()
    const clean = steps.filter((s) => s.text.trim())
    const allDone = clean.length > 0 && clean.every((s) => s.done)
    updateTask(task.id, { title: title.trim() || task.title, due, steps: clean, doneAt: allDone ? task.doneAt || new Date().toISOString() : null })
    navigate(-1)
  }

  return (
    <main className="page no-tabs">
      <Header title="Edit task" />
      <form className="stack" onSubmit={save} style={{ gap: 18 }}>
        <div className="field">
          <label htmlFor="title">Task</label>
          <input id="title" className="input" value={title} onChange={(e) => setTitle(e.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="due">Due date</label>
          <input id="due" className="input" type="date" value={due} onChange={(e) => setDue(e.target.value)} />
        </div>
        <fieldset className="stack" style={{ border: 'none', padding: 0, margin: 0 }}>
          <legend style={{ fontWeight: 600, marginBottom: 6 }}>Steps</legend>
          {steps.map((s, i) => (
            <div className="row" key={s.id} style={{ gap: 6 }}>
              <input className="input" value={s.text} onChange={(e) => change(i, e.target.value)} aria-label={`Step ${i + 1}`} />
              <button type="button" className="icon-btn" onClick={() => move(i, -1)} aria-label={`Move step ${i + 1} up`} disabled={i === 0} style={{ transform: 'rotate(90deg)' }}><Icon name="back" size={18} /></button>
              <button type="button" className="icon-btn" onClick={() => remove(i)} aria-label={`Remove step ${i + 1}`}><Icon name="x" size={18} /></button>
            </div>
          ))}
          <button type="button" className="btn ghost" onClick={add}><Icon name="plus" size={18} /> Add a step</button>
        </fieldset>
        <button className="btn block" type="submit">Save</button>
      </form>
    </main>
  )
}
