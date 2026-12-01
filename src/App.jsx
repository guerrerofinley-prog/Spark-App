/*
  APP: the map of the app. START READING HERE.

  What it does:
    1. Lists every screen and its address (a "route")
    2. Shows the bottom tab bar on the four main screens
    3. Sends new users to the Welcome screens first
    4. Switches between light and dark mode and the accent colour

  Try this: add a new screen (see GUIDE.md, part 6).
*/
import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { useStore } from './data/store'
import TabBar from './components/TabBar'

// Every screen lives in its own file in the pages folder
import Welcome from './pages/Welcome'
import SignUp from './pages/SignUp'
import Login from './pages/Login'
import Home from './pages/Home'
import Tasks from './pages/Tasks'
import NewTask from './pages/NewTask'
import TaskDetail from './pages/TaskDetail'
import EditTask from './pages/EditTask'
import Focus from './pages/Focus'
import Break from './pages/Break'
import Complete from './pages/Complete'
import Progress from './pages/Progress'
import Notifications from './pages/Notifications'
import Settings from './pages/Settings'
import Theme from './pages/Theme'

// The four screens that show the bottom tab bar
const SCREENS_WITH_TAB_BAR = ['/', '/tasks', '/progress', '/settings']

// Screens a brand-new user is allowed to see before finishing Welcome
const START_SCREENS = ['/welcome', '/signup', '/login']

export default function App() {
  const { settings } = useStore()      // the saved settings (name, theme, ...)
  const location = useLocation()       // which address we're on, like "/tasks"
  const address = location.pathname

  // Apply light/dark mode and the accent colour (see the function at the bottom)
  useTheme(settings.mode, settings.accent)

  // New user? Send them to the Welcome screens first.
  if (!settings.onboarded && !START_SCREENS.includes(address)) {
    return <Navigate to="/welcome" replace />
  }

  return (
    <div className="app">
      <Routes>
        {/* Before you're in */}
        <Route path="/welcome" element={<Welcome />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/login" element={<Login />} />

        {/* The four main screens (with the tab bar) */}
        <Route path="/" element={<Home />} />
        <Route path="/tasks" element={<Tasks />} />
        <Route path="/progress" element={<Progress />} />
        <Route path="/settings" element={<Settings />} />

        {/* Working on a task. ":id" is filled in with the task's id. */}
        <Route path="/new" element={<NewTask />} />
        <Route path="/task/:id" element={<TaskDetail />} />
        <Route path="/task/:id/edit" element={<EditTask />} />
        <Route path="/focus/:id" element={<Focus />} />
        <Route path="/break/:id" element={<Break />} />
        <Route path="/complete/:id" element={<Complete />} />

        {/* Opened from Home and Settings */}
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/settings/theme" element={<Theme />} />

        {/* Any other address: go Home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      {SCREENS_WITH_TAB_BAR.includes(address) && <TabBar />}
    </div>
  )
}

/*
  useTheme: writes two labels on the <html> tag, for example
    <html data-theme="dark" data-accent="pink">
  styles.css (part 1) picks the colours from those two labels.
*/
function useTheme(mode, accent) {
  useEffect(() => {
    // Does the phone itself want dark mode?
    const phoneSetting = window.matchMedia('(prefers-color-scheme: dark)')

    function apply() {
      const dark = mode === 'dark' || (mode === 'system' && phoneSetting.matches)
      document.documentElement.dataset.theme = dark ? 'dark' : 'light'
      document.documentElement.dataset.accent = accent
    }

    apply()
    phoneSetting.addEventListener('change', apply)                // phone switches mode later
    return () => phoneSetting.removeEventListener('change', apply) // tidy up
  }, [mode, accent]) // run again whenever mode or accent changes
}
