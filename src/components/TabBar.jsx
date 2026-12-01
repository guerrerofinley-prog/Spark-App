/*
  TAB BAR: the bar at the bottom of the screen (like Instagram's),
  with a big + in the middle for a new task.

  Used by: App.jsx (on Home, Tasks, Progress and Settings)
  Styles: styles.css, part 6

  Try this: rename a tab by changing its label below.
*/
import { NavLink } from 'react-router-dom'
import Icon from './Icon'

const TABS = [
  { address: '/', icon: 'home', label: 'Home' },
  { address: '/tasks', icon: 'tasks', label: 'Tasks' },
  { address: '/new', icon: 'plus', label: 'New task', isPlus: true },
  { address: '/progress', icon: 'progress', label: 'Progress' },
  { address: '/settings', icon: 'settings', label: 'Settings' },
]

export default function TabBar() {
  return (
    <nav className="tabbar" aria-label="Main">
      {TABS.map((tab) => (
        // NavLink is a link that adds the class "active" when you're on its screen
        <NavLink key={tab.address} to={tab.address} end className="tab">
          {tab.isPlus ? (
            <>
              <span className="tab-plus"><Icon name="plus" size={26} /></span>
              <span className="sr-only">{tab.label}</span>
            </>
          ) : (
            <>
              <span className="tab-icon"><Icon name={tab.icon} /></span>
              <span>{tab.label}</span>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  )
}
