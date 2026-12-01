// Notifications: choose which reminders you want.
// FOR NOW these switches are only saved. Real reminders that pop up on the
// phone come later (they need the installed app or a backend).
import { useStore } from '../data/store'
import Header from '../components/Header'

const OPTIONS = [
  { key: 'daily', title: 'Daily nudge', text: 'A gentle reminder to start one task.' },
  { key: 'breaks', title: 'Break reminders', text: 'Tells you when a focus or break timer ends.' },
  { key: 'streak', title: 'Streak saver', text: 'A reminder in the evening if you have no steps yet today.' },
]

export default function Notifications() {
  const { settings, updateSettings } = useStore()
  const n = settings.notifications
  const set = (patch) => updateSettings({ notifications: { ...n, ...patch } })

  return (
    <main className="page no-tabs">
      <Header title="Notifications" />
      <ul className="menu">
        {OPTIONS.map((o) => (
          <li key={o.key} className="menu-row" style={{ paddingTop: 12, paddingBottom: 12 }}>
            <div style={{ flex: 1 }}>
              <p style={{ fontWeight: 600 }} id={`n-${o.key}`}>{o.title}</p>
              <p className="small muted">{o.text}</p>
            </div>
            <button className="switch" role="switch" aria-checked={n[o.key]} aria-labelledby={`n-${o.key}`} onClick={() => set({ [o.key]: !n[o.key] })} />
          </li>
        ))}
      </ul>
      {n.daily && (
        <div className="field">
          <label htmlFor="time">Daily nudge time</label>
          <input id="time" className="input" type="time" value={n.dailyTime} onChange={(e) => set({ dailyTime: e.target.value })} />
        </div>
      )}
      <p className="small muted">Reminders will start working in a later version.</p>
    </main>
  )
}
