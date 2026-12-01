// New task: a title, a due date, and up to a few small steps.
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStore } from '../data/store'
import Header from '../components/Header'
import Icon from '../components/Icon'

export default function NewTask() {
  const { addTask } = useStore()
  const navigate = useNavigate()
  const [title, setTitle] = useState('')
  const [due, setDue] = useState('')
  const [steps, setSteps] = useState(['', '', ''])

  const setStep = (i, text) => setSteps(steps.map((s, n) => (n === i ? text : s)))
  const removeStep = (i) => setSteps(steps.filter((_, n) => n !== i))

  const save = (e) => {
    e.preventDefault()
    const task = addTask({ title, due, steps })
    navigate(`/task/${task.id}`, { replace: true })
  }

  return (
    <main className="page no-tabs">
      <Header title="New task" />
      <form className="stack" onSubmit={save} style={{ gap: 18 }}>
        <div className="field">
          <label htmlFor="title">What do you want to do?</label>
          <input id="title" className="input" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Clean my desk" required autoFocus />
        </div>
        <div className="field">
          <label htmlFor="due">Due date (optional)</label>
          <input id="due" className="input" type="date" value={due} onChange={(e) => setDue(e.target.value)} />
        </div>

        <fieldset className="stack" style={{ border: 'none', padding: 0, margin: 0 }}>
          <legend style={{ fontWeight: 600, marginBottom: 6 }}>Small steps</legend>
          <p className="small muted">Make each step something you could do in a few minutes.</p>
          {steps.map((s, i) => (
            <div className="row" key={i}>
              <input className="input" value={s} onChange={(e) => setStep(i, e.target.value)} placeholder={`Step ${i + 1}`} aria-label={`Step ${i + 1}`} />
              <button type="button" className="icon-btn" onClick={() => removeStep(i)} aria-label={`Remove step ${i + 1}`}><Icon name="x" size={18} /></button>
            </div>
          ))}
          <button type="button" className="btn ghost" onClick={() => setSteps([...steps, ''])}><Icon name="plus" size={18} /> Add a step</button>
        </fieldset>

        <button className="btn block" type="submit" disabled={!title.trim()}>Save task</button>
      </form>
    </main>
  )
}
