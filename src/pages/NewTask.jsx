/*
  NEW TASK  ·  address: /new  (the big + in the tab bar)
  What you see: boxes for the task name, a due date, and small steps.

  How it works:
    1. title, due and steps remember what's typed
    2. steps is a list of words, one per box. It starts with 3 empty boxes.
    3. Save: make the task (empty step boxes are skipped) and open it
*/
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStore } from '../data/store'
import Header from '../components/Header'
import Icon from '../components/Icon'

export default function NewTask() {
  const [title, setTitle] = useState('')
  const [due, setDue] = useState('')
  const [steps, setSteps] = useState(['', '', ''])
  const { addTask } = useStore()
  const navigate = useNavigate()

  // Change the words in one step box (number = which box: 0, 1, 2, ...)
  function changeStep(number, text) {
    const copy = [...steps]
    copy[number] = text
    setSteps(copy)
  }

  function removeStep(number) {
    setSteps(steps.filter((_, n) => n !== number))
  }

  function addStepBox() {
    setSteps([...steps, ''])
  }

  function handleSubmit(event) {
    event.preventDefault()
    const task = addTask({ title, due, steps })
    navigate('/task/' + task.id, { replace: true })
  }

  return (
    <main className="page no-tabs">
      <Header title="New task" />

      <form className="stack" onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="title">What do you want to do?</label>
          <input id="title" className="input" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Clean my desk" maxLength={80} required />
        </div>

        <div className="field">
          <label htmlFor="due">Due date (optional)</label>
          <input id="due" className="input" type="date" value={due} onChange={(e) => setDue(e.target.value)} />
        </div>

        <fieldset className="group">
          <legend>Small steps</legend>
          <p className="small muted">Make each step something you could do in a few minutes.</p>

          {steps.map((text, number) => (
            <div className="row" key={number}>
              <input
                className="input"
                value={text}
                onChange={(e) => changeStep(number, e.target.value)}
                placeholder={'Step ' + (number + 1)}
                maxLength={120}
                aria-label={'Step ' + (number + 1)}
              />
              <button type="button" className="icon-btn" onClick={() => removeStep(number)} aria-label={'Remove step ' + (number + 1)}>
                <Icon name="x" size={18} />
              </button>
            </div>
          ))}

          <button type="button" className="btn grey" onClick={addStepBox}>
            <Icon name="plus" size={18} /> Add a step
          </button>
        </fieldset>

        <button className="btn full" type="submit" disabled={title.trim() === ''}>Save task</button>
      </form>
    </main>
  )
}
