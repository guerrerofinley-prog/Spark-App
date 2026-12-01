/*
  SETTINGS  ·  address: /settings
  What you see: your name, links to Theme & colours and Notifications,
  focus and break lengths, and Reset everything.

  Every change saves straight away (no Save button needed).
*/
import { Link } from 'react-router-dom'
import { useStore } from '../data/store'
import Icon from '../components/Icon'

export default function Settings() {
  const { settings, updateSettings, resetAll } = useStore()

  function reset() {
    if (confirm('Delete all tasks and settings on this device? This cannot be undone.')) {
      resetAll()
    }
  }

  return (
    <main className="page">
      <h1>Settings</h1>

      <div className="field">
        <label htmlFor="name">Your name</label>
        <input id="name" className="input" value={settings.name} onChange={(e) => updateSettings({ name: e.target.value })} />
      </div>

      <ul className="menu">
        <li>
          <Link className="menu-row" to="/settings/theme">
            <Icon name="palette" /> <span className="spacer">Theme & colours</span> <Icon name="chevron" size={18} />
          </Link>
        </li>
        <li>
          <Link className="menu-row" to="/notifications">
            <Icon name="bell" /> <span className="spacer">Notifications</span> <Icon name="chevron" size={18} />
          </Link>
        </li>
      </ul>

      <section className="stack">
        <h2>Timers</h2>
        <MinutePicker
          label="Focus length"
          value={settings.focusMinutes}
          choices={[5, 10, 15, 25]}
          onPick={(minutes) => updateSettings({ focusMinutes: minutes })}
        />
        <MinutePicker
          label="Break length"
          value={settings.breakMinutes}
          choices={[2, 5, 10]}
          onPick={(minutes) => updateSettings({ breakMinutes: minutes })}
        />
      </section>

      <button className="btn full danger" onClick={reset}>Reset everything</button>
      <p className="small muted center">Spark v0.1 · Your data stays on this device.</p>
    </main>
  )
}

// A row of minute pills. A small component used only on this screen.
function MinutePicker({ label, value, choices, onPick }) {
  return (
    <div className="stack">
      <p className="small bold">{label}</p>
      <div className="chips" role="group" aria-label={label}>
        {choices.map((minutes) => (
          <button
            key={minutes}
            className={value === minutes ? 'chip on' : 'chip'}
            aria-pressed={value === minutes}
            onClick={() => onPick(minutes)}
          >
            {minutes} min
          </button>
        ))}
      </div>
    </div>
  )
}
