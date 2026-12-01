// ============================================================
// APP: the list of screens (routes) and the theme.
// To add a screen: make a file in src/pages, import it here,
// and add a <Route path="/your-page" element={<YourPage />} />
// ============================================================
import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { useStore } from './data/store'
import TabBar from './components/TabBar'

import Welcome from './pages/Welcome'
import Login from './pages/Login'
import SignUp from './pages/SignUp'
import Home from './pages/Home'
import Tasks from './pages/Tasks'
import NewTask from './pages/NewTask'
import TaskDetail from './pages/TaskDetail'
import EditSteps from './pages/EditSteps'
import Focus from './pages/Focus'
import Break from './pages/Break'
import Complete from './pages/Complete'
import Progress from './pages/Progress'
import Notifications from './pages/Notifications'
import Settings from './pages/Settings'
import Theme from './pages/Theme'

// Screens that show the bottom tab bar
const TAB_PAGES = ['/', '/tasks', '/progress', '/settings']
// Screens you can see before finishing the welcome steps
const START_PAGES = ['/welcome', '/login', '/signup']

export default function App() {
  const { settings } = useStore()
  const { pathname } = useLocation()
  useTheme(settings.mode, settings.accent)

  if (!settings.onboarded && !START_PAGES.includes(pathname)) {
    return <Navigate to="/welcome" replace />
  }

  return (
    <div className="app">
      <Routes>
        <Route path="/welcome" element={<Welcome />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />

        <Route path="/" element={<Home />} />
        <Route path="/tasks" element={<Tasks />} />
        <Route path="/new" element={<NewTask />} />
        <Route path="/task/:id" element={<TaskDetail />} />
        <Route path="/task/:id/edit" element={<EditSteps />} />
        <Route path="/focus/:id" element={<Focus />} />
        <Route path="/break/:id" element={<Break />} />
        <Route path="/complete/:id" element={<Complete />} />
        <Route path="/progress" element={<Progress />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/settings/theme" element={<Theme />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      {TAB_PAGES.includes(pathname) && <TabBar />}
    </div>
  )
}

// Puts data-theme="light|dark" and data-accent="pink|..." on <html>.
// The CSS in styles/global.css swaps the colours from those two values.
function useTheme(mode, accent) {
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const apply = () => {
      const dark = mode === 'dark' || (mode === 'system' && media.matches)
      document.documentElement.dataset.theme = dark ? 'dark' : 'light'
      document.documentElement.dataset.accent = accent
      const color = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim()
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', color)
    }
    apply()
    media.addEventListener('change', apply)
    return () => media.removeEventListener('change', apply)
  }, [mode, accent])
}
