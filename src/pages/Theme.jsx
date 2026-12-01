// Theme & colours: light / dark / match phone, and the accent colour.
import { useStore } from '../data/store'
import Header from '../components/Header'

const MODES = [
  { id: 'system', label: 'Match phone' },
  { id: 'light', label: 'Light' },
  { id: 'dark', label: 'Dark' },
]

// The swatch colours shown here match the light-mode accents in styles/global.css
const ACCENTS = [
  { id: 'pink', label: 'Pink', color: '#db2777' },
  { id: 'teal', label: 'Teal', color: '#0f766e' },
  { id: 'blue', label: 'Blue', color: '#2563eb' },
  { id: 'purple', label: 'Purple', color: '#7c3aed' },
  { id: 'orange', label: 'Orange', color: '#c2410c' },
  { id: 'mono', label: 'Mono', color: '#737373' },
]

export default function Theme() {
  const { settings, updateSettings } = useStore()

  return (
    <main className="page no-tabs">
      <Header title="Theme & colours" />

      <section className="stack">
        <h2>Mode</h2>
        <div className="chips" role="group" aria-label="Mode">
          {MODES.map((m) => (
            <button key={m.id} className="chip" aria-pressed={settings.mode === m.id} onClick={() => updateSettings({ mode: m.id })}>{m.label}</button>
          ))}
        </div>
      </section>

      <section className="stack">
        <h2>Accent colour</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }} role="group" aria-label="Accent colour">
          {ACCENTS.map((a) => (
            <button
              key={a.id}
              aria-pressed={settings.accent === a.id}
              onClick={() => updateSettings({ accent: a.id })}
              className="card stack"
              style={{ alignItems: 'center', gap: 8, cursor: 'pointer', border: settings.accent === a.id ? '2px solid var(--accent)' : '2px solid transparent' }}
            >
              <span style={{ width: 40, height: 40, borderRadius: 999, background: a.color }} aria-hidden="true" />
              <span className="small">{a.label}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="card accent stack">
        <p className="small muted">Preview</p>
        <h2>Next step: Make the bed</h2>
        <button className="btn block" type="button">Start focus</button>
      </section>
    </main>
  )
}
