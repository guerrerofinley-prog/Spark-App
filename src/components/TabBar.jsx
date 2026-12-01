// The bar at the bottom of the screen (like Instagram's), with a big + in the middle.
import { NavLink } from 'react-router-dom'
import Icon from './Icon'
import './TabBar.css'

const tabs = [
  { to: '/', icon: 'home', label: 'Home' },
  { to: '/tasks', icon: 'tasks', label: 'Tasks' },
  { to: '/new', icon: 'plus', label: 'New task', big: true },
  { to: '/progress', icon: 'progress', label: 'Progress' },
  { to: '/settings', icon: 'settings', label: 'Settings' },
]

export default function TabBar() {
  return (
    <nav className="tabbar" aria-label="Main">
      {tabs.map((t) => (
        <NavLink key={t.to} to={t.to} end={t.to === '/'} className={t.big ? 'tab big' : 'tab'}>
          <span className="tab-icon"><Icon name={t.icon} size={t.big ? 26 : 22} /></span>
          <span className={t.big ? 'sr-only' : 'tab-label'}>{t.label}</span>
        </NavLink>
      ))}
    </nav>
  )
}
