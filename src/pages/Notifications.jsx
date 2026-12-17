/*
  NOTIFICATIONS  ·  address: /notifications  (the bell on Home)
  What you see: switches for the reminders you want, and a time for the daily nudge.

  FOR NOW: the switches are only saved. Reminders that pop up on the phone
  come later (they need the installed app or a backend).

  Try this: add a new reminder to REMINDERS. Also add its key (e.g. water: false)
  to "notifications" in DEFAULT_SETTINGS in data/store.jsx.
*/
import { useStore } from '../data/store'
import Header from '../components/Header'

const REMINDERS = [
  { key: 'daily', title: 'Daily nudge', text: 'A gentle reminder to start one task.' },
  { key: 'breaks', title: 'Break reminders', text: 'Tells you when a focus or break timer ends.' },
  { key: 'streak', title: 'Streak saver', text: 'An evening reminder if you have no steps yet today.' },
]

export default function Notifications() {
  const { settings, updateSettings } = useStore()
  const choices = settings.notifications

  // Change one choice and keep the others, e.g. change({ daily: false })
  function change(newChoice) {
    updateSettings({ notifications: { ...choices, ...newChoice } })
  }

  return (
    <main className="page no-tabs">
      <Header title="Notifications" />

      <ul className="menu">
        {REMINDERS.map((reminder) => {
          const isOn = choices[reminder.key]
          return (
            <li key={reminder.key} className="menu-row">
              <div className="spacer">
                <p className="bold" id={'label-' + reminder.key}>
                  {reminder.title} <span className="tag">Coming soon</span>
                </p>
                <p className="small muted">{reminder.text}</p>
              </div>
              <button
                className={isOn ? 'switch on' : 'switch'}
                role="switch"
                aria-checked={isOn}
                aria-labelledby={'label-' + reminder.key}
                onClick={() => change({ [reminder.key]: !isOn })}
              />
            </li>
          )
        })}
      </ul>

      {/* The time box only shows when the daily nudge is on */}
      {choices.daily && (
        <div className="field">
          <label htmlFor="time">Daily nudge time</label>
          <input id="time" className="input" type="time" value={choices.dailyTime} onChange={(e) => change({ dailyTime: e.target.value })} />
        </div>
      )}

      <p className="small muted">Reminders don't pop up yet. Your choices are saved for when they do.</p>
    </main>
  )
}
