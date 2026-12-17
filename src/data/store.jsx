/*
  STORE: where the app keeps its data (tasks, settings, history).

  What it does:
    - Holds the data while the app is open
    - Saves it in this browser (localStorage), so it's still there after a refresh
    - Gives every screen the same data and the same helper functions

  How a screen uses it:
    const { tasks, addTask } = useStore()

  A task looks like this:
    {
      id: 'k3j9x2',
      title: 'Tidy my room',
      due: '2026-12-05',        // '' means no due date
      doneAt: null,             // the time it was finished, or null
      steps: [ { id: 'a1', text: 'Make the bed', done: false } ],
    }

  Note: data stays on this device only. Accounts that sync between phones
  need a backend (a server), which is a later step.
*/
import { createContext, useContext, useEffect, useState } from 'react'

// The settings a brand-new user starts with
const DEFAULT_SETTINGS = {
  name: '',
  onboarded: false, // has the user finished the Welcome screens?
  mode: 'system',   // 'light', 'dark' or 'system' (match the phone)
  accent: 'pink',   // 'pink', 'teal', 'blue', 'purple', 'orange' or 'mono'
  focusMinutes: 15,
  breakMinutes: 5,
  notifications: { daily: true, dailyTime: '16:00', breaks: true, streak: false },
}

// ---------------------------------------------------------------------
// Saving and loading
// ---------------------------------------------------------------------

// Load something saved earlier. If nothing is saved yet, use the default.
function load(name, defaultValue) {
  try {
    const saved = localStorage.getItem('spark.' + name)
    if (saved) return JSON.parse(saved) // turn the saved text back into data
  } catch {
    // the browser blocked storage (private window): just use the default
  }
  return defaultValue
}

// Works like React's useState, but also saves the value every time it changes
// onSaveFailed: called with true when saving fails, false when it works again
function useSavedState(name, defaultValue, onSaveFailed) {
  const [value, setValue] = useState(() => load(name, defaultValue))

  useEffect(() => {
    try {
      localStorage.setItem('spark.' + name, JSON.stringify(value)) // data -> text
      onSaveFailed(false)
    } catch {
      // storage full or blocked: the app still works, but tells you it can't remember
      onSaveFailed(true)
    }
  }, [name, value]) // eslint-disable-line react-hooks/exhaustive-deps

  // Another tab of the app saved something: pick up its newer data,
  // so this tab doesn't save its older copy over the top of it
  useEffect(() => {
    function onOtherTab(event) {
      if (event.key !== 'spark.' + name || event.newValue === null) return
      try {
        setValue(JSON.parse(event.newValue))
      } catch {
        // not readable: keep what this tab has
      }
    }
    window.addEventListener('storage', onOtherTab)
    return () => window.removeEventListener('storage', onOtherTab)
  }, [name])

  return [value, setValue]
}

// ---------------------------------------------------------------------
// Small helpers
// ---------------------------------------------------------------------

// A random short id like 'k3j9x2', so every task and step has its own name
function makeId() {
  return Math.random().toString(36).slice(2, 10)
}

// A date as 'YYYY-MM-DD', like '2026-12-01'. Uses the phone's own time zone.
export function dateKey(date = new Date()) {
  const month = String(date.getMonth() + 1).padStart(2, '0') // months start at 0 in JavaScript!
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
}

// The first step that isn't ticked yet (or undefined if all are done)
export function nextStep(task) {
  return task.steps.find((step) => !step.done)
}

// A due date like '2026-12-09' as words, like 'Wed 9 Dec'
export function formatDue(due) {
  const [year, month, day] = due.split('-').map(Number)
  const date = new Date(year, month - 1, day) // months start at 0 in JavaScript!
  return date.toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' })
}

// Is the task past its due date and not done yet?
// ('2026-12-09' < '2026-12-10' works because the dates are written biggest part first)
export function isOverdue(task) {
  return Boolean(task.due) && !task.doneAt && task.due < dateKey()
}

// Timers (Focus and Break) are saved as an end time, so leaving the screen,
// a refresh or a sleeping phone doesn't lose time.
// kind is 'focus' or 'break'. A saved timer looks like:
//   { taskId: 'k3j9x2', endsAt: 1765950000000, left: 900 }
//   endsAt: when it reaches 0 (a time in milliseconds), or null while paused
//   left: seconds left while paused
export function loadTimer(kind, taskId) {
  const timer = load('timer.' + kind, null)
  return timer && timer.taskId === taskId ? timer : null
}
export function saveTimer(kind, timer) {
  try {
    localStorage.setItem('spark.timer.' + kind, JSON.stringify(timer))
  } catch {
    // can't save: the timer still works while this screen is open
  }
}
export function clearTimer(kind) {
  try {
    localStorage.removeItem('spark.timer.' + kind)
  } catch {
    // nothing to do
  }
}

// How much of a task is done, from 0 to 100
export function percentDone(task) {
  if (task.steps.length === 0) return task.doneAt ? 100 : 0
  const doneCount = task.steps.filter((step) => step.done).length
  return Math.round((doneCount / task.steps.length) * 100)
}

// ---------------------------------------------------------------------
// The store itself
// ---------------------------------------------------------------------
const StoreContext = createContext(null)

export function StoreProvider({ children }) {
  // Which of the three saved things couldn't be saved, e.g. { tasks: true }
  const [failed, setFailed] = useState({})
  function saveFailedFor(name) {
    return (didFail) => setFailed((before) => (before[name] === didFail ? before : { ...before, [name]: didFail }))
  }
  const saveFailed = Object.values(failed).some(Boolean)

  const [settings, setSettings] = useSavedState('settings', DEFAULT_SETTINGS, saveFailedFor('settings'))
  const [tasks, setTasks] = useSavedState('tasks', [], saveFailedFor('tasks'))
  // history: one entry for every step finished, like { date: '2026-12-01', stepId: 'a1' }.
  // The Progress screen counts these.
  const [history, setHistory] = useSavedState('history', [], saveFailedFor('history'))

  // Change some settings, keep the rest. Example: updateSettings({ accent: 'teal' })
  function updateSettings(changes) {
    setSettings({ ...settings, ...changes })
  }

  // Make a new task and put it at the top of the list
  function addTask({ title, due = '', steps = [] }) {
    const filledSteps = steps.filter((text) => text.trim() !== '') // skip empty boxes
    const task = {
      id: makeId(),
      title: title.trim(),
      due: due,
      doneAt: null,
      steps: filledSteps.map((text) => ({ id: makeId(), text: text.trim(), done: false })),
    }
    setTasks([task, ...tasks])
    return task
  }

  // Change some parts of one task. Example: updateTask(id, { title: 'New name' })
  function updateTask(id, changes) {
    setTasks(tasks.map((task) => (task.id === id ? { ...task, ...changes } : task)))
  }

  function deleteTask(id) {
    setTasks(tasks.filter((task) => task.id !== id))
  }

  // Tick (or untick) one step. When every step is ticked, the task is done.
  function toggleStep(taskId, stepId) {
    const task = tasks.find((t) => t.id === taskId)
    const steps = task.steps.map((step) =>
      step.id === stepId ? { ...step, done: !step.done } : step
    )
    const wasTicked = task.steps.find((step) => step.id === stepId).done
    if (wasTicked) removeFromHistory(stepId) // unticked: take it off Progress again
    else addToHistory([stepId])

    const allDone = steps.every((step) => step.done)
    updateTask(taskId, { steps: steps, doneAt: allDone ? new Date().toISOString() : null })
  }

  // Mark the whole task done in one go (ticks any steps that are left)
  function completeTask(taskId) {
    const task = tasks.find((t) => t.id === taskId)
    const stepsLeft = task.steps.filter((step) => !step.done).map((step) => step.id)
    // count at least 1, even for a task with no steps (then the task's own id is used)
    addToHistory(stepsLeft.length > 0 ? stepsLeft : [task.id])

    const steps = task.steps.map((step) => ({ ...step, done: true }))
    updateTask(taskId, { steps: steps, doneAt: new Date().toISOString() })
  }

  // Add finished steps to today's history (a list of step ids)
  function addToHistory(stepIds) {
    const newEntries = stepIds.map((stepId) => ({ date: dateKey(), stepId: stepId }))
    setHistory([...history, ...newEntries])
  }

  // Take one step off the history again (when it's unticked)
  function removeFromHistory(stepId) {
    let index = history.findIndex((entry) => entry.stepId === stepId)
    // Entries saved before 17 Dec 2026 have no stepId: take one of today's instead
    if (index === -1) index = history.findIndex((entry) => !entry.stepId && entry.date === dateKey())
    if (index === -1) return
    setHistory(history.filter((_, number) => number !== index))
  }

  // Delete everything and start fresh (Settings > Reset everything)
  function resetAll() {
    setTasks([])
    setHistory([])
    setSettings(DEFAULT_SETTINGS)
  }

  // Everything a screen can use with useStore()
  const everything = {
    settings, updateSettings,
    tasks, addTask, updateTask, deleteTask, toggleStep, completeTask,
    history, resetAll,
  }
  return (
    <StoreContext.Provider value={everything}>
      {saveFailed && (
        <p className="save-banner" role="alert">
          This browser isn't saving Spark right now (full, or a private window).
          Changes will be lost when you close or refresh the page.
        </p>
      )}
      {children}
    </StoreContext.Provider>
  )
}

// Screens call this to get the data: const { tasks } = useStore()
export function useStore() {
  return useContext(StoreContext)
}
