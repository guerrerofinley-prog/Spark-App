/*
  EDIT TASK  ·  address: /task/<id>/edit  (the pencil on a task)
  What you see: the task's name, due date and steps, ready to change.
  You can rename steps, move them up, remove them, or add new ones.

  How it works:
    1. Copy the task's details into title, due and steps
    2. Changes only happen on this screen until you press Save
    3. Save: write them back to the store and go back
*/
import { useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { useStore } from '../data/store'
import Header from '../components/Header'
import Icon from '../components/Icon'

export default function EditTask() {
  const { id } = useParams()
  const { tasks, updateTask } = useStore()
  const navigate = useNavigate()
  const task = tasks.find((t) => t.id === id)

  // "task ? ... : ..." means: if the task exists use its value, otherwise use ''
  const [title, setTitle] = useState(task ? task.title : '')
  const [due, setDue] = useState(task ? task.due : '')
  const [steps, setSteps] = useState(task ? task.steps : [])

  if (!task) return <Navigate to="/tasks" replace />

  function changeStep(number, text) {
    const copy = [...steps]
    copy[number] = { ...copy[number], text: text }
    setSteps(copy)
  }

  // Swap a step with the one above it
  function moveUp(number) {
    if (number === 0) return
    const copy = [...steps]
    const above = copy[number - 1]
    copy[number - 1] = copy[number]
    copy[number] = above
    setSteps(copy)
  }

  function removeStep(number) {
    setSteps(steps.filter((_, n) => n !== number))
  }

  function addStep() {
    const newStep = { id: String(Date.now()), text: '', done: false }
    setSteps([...steps, newStep])
  }

  function handleSubmit(event) {
    event.preventDefault()
    const filledSteps = steps.filter((step) => step.text.trim() !== '')
    // No steps? Then the task stays done (or not done) as it was.
    const allDone = filledSteps.length > 0
      ? filledSteps.every((step) => step.done)
      : Boolean(task.doneAt)
    updateTask(task.id, {
      title: title.trim() || task.title, // keep the old name if the box is empty
      due: due,
      steps: filledSteps,
      doneAt: allDone ? task.doneAt || new Date().toISOString() : null,
    })
    navigate(-1) // back to the task
  }

  return (
    <main className="page no-tabs">
      <Header title="Edit task" />

      <form className="stack" onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="title">Task</label>
          <input id="title" className="input" value={title} onChange={(e) => setTitle(e.target.value)} maxLength={80} />
        </div>

        <div className="field">
          <label htmlFor="due">Due date</label>
          <input id="due" className="input" type="date" value={due} onChange={(e) => setDue(e.target.value)} />
        </div>

        <fieldset className="group">
          <legend>Steps</legend>
          {steps.map((step, number) => (
            <div className="row" key={step.id}>
              <input className="input" value={step.text} onChange={(e) => changeStep(number, e.target.value)} maxLength={120} aria-label={'Step ' + (number + 1)} />
              <button type="button" className="icon-btn" onClick={() => moveUp(number)} disabled={number === 0} aria-label={'Move step ' + (number + 1) + ' up'}>
                <Icon name="up" size={18} />
              </button>
              <button type="button" className="icon-btn" onClick={() => removeStep(number)} aria-label={'Remove step ' + (number + 1)}>
                <Icon name="x" size={18} />
              </button>
            </div>
          ))}
          <button type="button" className="btn grey" onClick={addStep}>
            <Icon name="plus" size={18} /> Add a step
          </button>
        </fieldset>

        <button className="btn full" type="submit">Save</button>
      </form>
    </main>
  )
}
