// Top bar for inner pages: a back button, a title, and an optional button on the right.
import { useNavigate } from 'react-router-dom'
import Icon from './Icon'

export default function Header({ title, right = null, back = true }) {
  const navigate = useNavigate()
  return (
    <header className="row" style={{ minHeight: 44 }}>
      {back && (
        <button className="icon-btn" onClick={() => navigate(-1)} aria-label="Go back">
          <Icon name="back" />
        </button>
      )}
      <h1 style={{ fontSize: '1.25rem' }}>{title}</h1>
      <span className="spacer" />
      {right}
    </header>
  )
}
