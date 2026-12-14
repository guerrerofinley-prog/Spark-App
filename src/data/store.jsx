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
function useSavedState(name, defaultValue) {
  const [value, setValue] = useState(() => load(name, defaultValue))

  useEffect(() => {
    try {
      localStorage.setItem('spark.' + name, JSON.stringify(value)) // data -> text
    } catch {
      // storage full or blocked: the app still works, it just won't remember
    }
  }, [name, value])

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
  const [settings, setSettings] = useSavedState('settings', DEFAULT_SETTINGS)
  const [tasks, setTasks] = useSavedState('tasks', [])
  // history: one entry for every step finished, like { date: '2026-12-01' }.
  // The Progress screen counts these.
  const [history, setHistory] = useSavedState('history', [])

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
    if (!wasTicked) addToHistory(1)

    const allDone = steps.every((step) => step.done)
    updateTask(taskId, { steps: steps, doneAt: allDone ? new Date().toISOString() : null })
  }

  // Mark the whole task done in one go (ticks any steps that are left)
  function completeTask(taskId) {
    const task = tasks.find((t) => t.id === taskId)
    const stepsLeft = task.steps.filter((step) => !step.done).length
    addToHistory(Math.max(stepsLeft, 1)) // count at least 1, even for a task with no steps

    const steps = task.steps.map((step) => ({ ...step, done: true }))
    updateTask(taskId, { steps: steps, doneAt: new Date().toISOString() })
  }

  // Add some finished steps to today's history
  function addToHistory(count) {
    const newEntries = []
    for (let i = 0; i < count; i++) newEntries.push({ date: dateKey() })
    setHistory([...history, ...newEntries])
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
  return <StoreContext.Provider value={everything}>{children}</StoreContext.Provider>
}

// Screens call this to get the data: const { tasks } = useStore()
export function useStore() {
  return useContext(StoreContext)
}
