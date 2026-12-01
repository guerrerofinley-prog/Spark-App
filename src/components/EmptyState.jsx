// What a page shows when there's nothing in it yet.
import { Link } from 'react-router-dom'

export default function EmptyState({ emoji, title, text, action, to }) {
  return (
    <div className="card center stack" style={{ padding: 32, alignItems: 'center' }}>
      <div style={{ fontSize: 40 }} aria-hidden="true">{emoji}</div>
      <h2>{title}</h2>
      <p className="muted">{text}</p>
      {action && <Link className="btn" to={to}>{action}</Link>}
    </div>
  )
}
