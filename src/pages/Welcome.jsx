/*
  WELCOME SCREENS  ·  address: /welcome
  What you see: three short intro slides the first time the app opens,
  then buttons to create an account or log in.

  How it works:
    1. "slide" remembers which slide we're on (0, 1 or 2)
    2. Next adds 1 to it
    3. On the last slide, the Next button is swapped for two links

  Try this: change the words in SLIDES, or add a fourth slide.
*/
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useStore } from '../data/store'

const SLIDES = [
  { emoji: '✨', title: 'Start anything', text: 'Big tasks feel smaller when you only see the next step.' },
  { emoji: '🪜', title: 'One step at a time', text: 'Break a task into tiny steps. Tick them off as you go.' },
  { emoji: '⏱️', title: 'Focus, then rest', text: 'A short timer helps you start. A break is part of the plan.' },
]

export default function Welcome() {
  const [slide, setSlide] = useState(0)
  const { updateSettings } = useStore()
  const navigate = useNavigate()

  const current = SLIDES[slide]
  const isLast = slide === SLIDES.length - 1

  // Skip: mark Welcome as finished and go Home
  function skip() {
    updateSettings({ onboarded: true })
    navigate('/', { replace: true })
  }

  return (
    <main className="page no-tabs spread">
      {/* Top: Skip button on the right */}
      <div className="row">
        <span className="spacer" />
        <button className="btn grey" onClick={skip}>Skip</button>
      </div>

      {/* Middle: the slide */}
      <section className="stack center" style={{ alignItems: 'center' }}>
        <div className="big-emoji" aria-hidden="true">{current.emoji}</div>
        <h1>{current.title}</h1>
        <p className="muted">{current.text}</p>

        {/* One dot per slide; the current one is long and coloured */}
        <div className="dots" role="img" aria-label={`Slide ${slide + 1} of ${SLIDES.length}`}>
          {SLIDES.map((s, number) => (
            <span key={number} className={number === slide ? 'dot on' : 'dot'} />
          ))}
        </div>
      </section>

      {/* Bottom: Next, or the two account buttons on the last slide */}
      <div className="stack">
        {isLast ? (
          <>
            <Link className="btn full" to="/signup">Create account</Link>
            <Link className="btn full outline" to="/login">I already have an account</Link>
          </>
        ) : (
          <button className="btn full" onClick={() => setSlide(slide + 1)}>Next</button>
        )}
      </div>
    </main>
  )
}
