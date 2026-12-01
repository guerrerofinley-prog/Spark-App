/*
  EMPTY STATE: what a list shows when there's nothing in it yet.

  Use it like this:
    <EmptyState emoji="📝" title="No tasks" text="Add one!" button="New task" to="/new" />
  The button is optional: leave out button and to for no button.
*/
import { Link } from 'react-router-dom'

export default function EmptyState({ emoji, title, text, button, to }) {
  return (
    <div className="card stack empty">
      <div className="emoji-md" aria-hidden="true">{emoji}</div>
      <h2>{title}</h2>
      <p className="muted">{text}</p>
      {button && <Link className="btn" to={to}>{button}</Link>}
    </div>
  )
}
