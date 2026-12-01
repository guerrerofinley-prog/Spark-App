/*
  THEME & COLOURS  ·  address: /settings/theme
  What you see: Light / Dark / Match phone, six accent colours,
  and a preview card.

  How it works: picking one saves it in settings. App.jsx then puts it on
  the <html> tag, and styles.css (part 1) changes the colours.

  Try this: add a "Mint" accent. See GUIDE.md, part 4.
*/
import { useStore } from '../data/store'
import Header from '../components/Header'

const MODES = [
  { id: 'system', label: 'Match phone' },
  { id: 'light', label: 'Light' },
  { id: 'dark', label: 'Dark' },
]

// "colour" is only for the round swatch here. The real colours are in styles.css.
const ACCENTS = [
  { id: 'pink', label: 'Pink', colour: '#db2777' },
  { id: 'teal', label: 'Teal', colour: '#0f766e' },
  { id: 'blue', label: 'Blue', colour: '#2563eb' },
  { id: 'purple', label: 'Purple', colour: '#7c3aed' },
  { id: 'orange', label: 'Orange', colour: '#c2410c' },
  { id: 'mono', label: 'Mono', colour: '#737373' },
]

export default function Theme() {
  const { settings, updateSettings } = useStore()

  return (
    <main className="page no-tabs">
      <Header title="Theme & colours" />

      <section className="stack">
        <h2>Mode</h2>
        <div className="chips" role="group" aria-label="Mode">
          {MODES.map((mode) => (
            <button
              key={mode.id}
              className={settings.mode === mode.id ? 'chip on' : 'chip'}
              aria-pressed={settings.mode === mode.id}
              onClick={() => updateSettings({ mode: mode.id })}
            >
              {mode.label}
            </button>
          ))}
        </div>
      </section>

      <section className="stack">
        <h2>Accent colour</h2>
        <div className="swatches" role="group" aria-label="Accent colour">
          {ACCENTS.map((accent) => (
            <button
              key={accent.id}
              className={settings.accent === accent.id ? 'card stack swatch on' : 'card stack swatch'}
              aria-pressed={settings.accent === accent.id}
              onClick={() => updateSettings({ accent: accent.id })}
            >
              <span className="swatch-dot" style={{ background: accent.colour }} aria-hidden="true" />
              <span className="small">{accent.label}</span>
            </button>
          ))}
        </div>
      </section>

      {/* A preview so you can see the colour on a real card and button */}
      <section className="card highlight stack">
        <p className="small muted">Preview</p>
        <h2>Next step: Make the bed</h2>
        <button className="btn full" type="button">Start focus</button>
      </section>
    </main>
  )
}
