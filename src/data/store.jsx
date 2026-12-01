// ============================================================
// THE STORE: where the app keeps its data.
// Everything is saved in this browser (localStorage), so it stays
// after a refresh. No accounts or server yet: that comes later.
// Any page can read or change data like this:
//   const { tasks, addTask } = useStore()
// ============================================================
import { createContext, useContext, useEffect, useState } from 'react'

const StoreContext = createContext(null)

const DEFAULT_SETTINGS = {
  name: '',
  onboarded: false,
  mode: 'system', // 'light' | 'dark' | 'system'
  accent: 'pink', // 'pink' | 'teal' | 'blue' | 'purple' | 'orange' | 'mono'
  focusMinutes: 15,
  breakMinutes: 5,
  notifications: { daily: true, dailyTime: '16:00', breaks: true, streak: false },
}

// Read saved data, or use the default if nothing is saved yet
function load(key, fallback) {
  try {
    const saved = localStorage.getItem('spark.' + key)
    return saved ? JSON.parse(saved) : fallback
  } catch {
    return fallback
  }
}

// Like useState, but it also saves the value every time it changes
function useSaved(key, fallback) {
  const [value, setValue] = useState(() => load(key, fallback))
  useEffect(() => {
    try {
      localStorage.setItem('spark.' + key, JSON.stringify(value))
    } catch {
      // storage is full or blocked (private window): the app still works, it just won't remember
    }
  }, [key, value])
  return [value, setValue]
}

const newId = () => Math.random().toString(36).slice(2, 10)

// Today's date as 'YYYY-MM-DD' in the phone's own time zone
export const today = (d = new Date()) => {
  const pad = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

export function StoreProvider({ children }) {
  const [settings, setSettings] = useSaved('settings', DEFAULT_SETTINGS)
  const [tasks, setTasks] = useSaved('tasks', [])
  const [history, setHistory] = useSaved('history', []) // one entry per finished step: { date, taskId }

  const updateSettings = (patch) => setSettings((s) => ({ ...s, ...patch }))

  // ---- Tasks ----
  const addTask = ({ title, steps = [], due = '' }) => {
    const task = {
      id: newId(),
      title: title.trim(),
      due,
      createdAt: new Date().toISOString(),
      doneAt: null,
      steps: steps.filter((s) => s.trim()).map((text) => ({ id: newId(), text: text.trim(), done: false })),
    }
    setTasks((list) => [task, ...list])
    return task
  }

  const updateTask = (id, patch) =>
    setTasks((list) => list.map((t) => (t.id === id ? { ...t, ...patch } : t)))

  const deleteTask = (id) => setTasks((list) => list.filter((t) => t.id !== id))

  // Tick or untick one step. When every step is ticked, the task is done.
  const toggleStep = (taskId, stepId) => {
    const task = tasks.find((t) => t.id === taskId)
    const step = task?.steps.find((s) => s.id === stepId)
    if (!step) return
    if (!step.done) setHistory((h) => [...h, { date: today(), taskId }])
    const steps = task.steps.map((s) => (s.id === stepId ? { ...s, done: !s.done } : s))
    const allDone = steps.length > 0 && steps.every((s) => s.done)
    updateTask(taskId, { steps, doneAt: allDone ? new Date().toISOString() : null })
  }

  // Mark the whole task done (ticks any steps left)
  const completeTask = (taskId) => {
    const task = tasks.find((t) => t.id === taskId)
    if (!task) return
    const left = Math.max(task.steps.filter((s) => !s.done).length, task.steps.length ? 0 : 1)
    setHistory((h) => [...h, ...Array.from({ length: left }, () => ({ date: today(), taskId }))])
    updateTask(taskId, { steps: task.steps.map((s) => ({ ...s, done: true })), doneAt: new Date().toISOString() })
  }

  const resetAll = () => {
    setTasks([])
    setHistory([])
    setSettings(DEFAULT_SETTINGS)
  }

  const value = {
    settings, updateSettings,
    tasks, addTask, updateTask, deleteTask, toggleStep, completeTask,
    history, resetAll,
  }
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  return useContext(StoreContext)
}

// Small helpers used on several pages
export const nextStep = (task) => task.steps.find((s) => !s.done)
export const percentDone = (task) =>
  task.steps.length
    ? Math.round((task.steps.filter((s) => s.done).length / task.steps.length) * 100)
    : task.doneAt ? 100 : 0
