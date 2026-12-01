// Settings: your name, theme, notifications, focus times, and reset.
import { Link } from 'react-router-dom'
import { useStore } from '../data/store'
import Icon from '../components/Icon'

export default function Settings() {
  const { settings, updateSettings, resetAll } = useStore()

  const reset = () => {
    if (confirm('Delete all tasks and settings on this device? This cannot be undone.')) resetAll()
  }

  return (
    <main className="page">
      <h1>Settings</h1>

      <div className="field">
        <label htmlFor="name">Your name</label>
        <input id="name" className="input" value={settings.name} onChange={(e) => updateSettings({ name: e.target.value })} autoComplete="given-name" />
      </div>

      <ul className="menu">
        <li><Link className="menu-row" to="/settings/theme"><Icon name="palette" /> <span className="spacer">Theme & colours</span> <Icon name="chevron" size={18} /></Link></li>
        <li><Link className="menu-row" to="/notifications"><Icon name="bell" /> <span className="spacer">Notifications</span> <Icon name="chevron" size={18} /></Link></li>
      </ul>

      <section className="stack">
        <h2><Icon name="timer" size={20} /> Timers</h2>
        <Picker label="Focus length" value={settings.focusMinutes} options={[5, 10, 15, 25]} onChange={(v) => updateSettings({ focusMinutes: v })} />
        <Picker label="Break length" value={settings.breakMinutes} options={[2, 5, 10]} onChange={(v) => updateSettings({ breakMinutes: v })} />
      </section>

      <button className="btn block danger" onClick={reset}>Reset everything</button>
      <p className="small muted center">Spark v0.1 · Your data stays on this device.</p>
    </main>
  )
}

function Picker({ label, value, options, onChange }) {
  return (
    <div className="stack" style={{ gap: 8 }}>
      <p className="small" style={{ fontWeight: 600 }}>{label}</p>
      <div className="chips" role="group" aria-label={label}>
        {options.map((m) => (
          <button key={m} className="chip" aria-pressed={value === m} onClick={() => onChange(m)}>{m} min</button>
        ))}
      </div>
    </div>
  )
}
