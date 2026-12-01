/*
  HEADER: the top of an inner screen: a back button, the title,
  and (optional) a button on the right.

  Use it like this:
    <Header title="New task" />
    <Header title="My task" right={<button>...</button>} />
*/
import { useNavigate } from 'react-router-dom'
import Icon from './Icon'

export default function Header({ title, right }) {
  const navigate = useNavigate()

  return (
    <header className="row">
      {/* navigate(-1) = go back one screen, like the browser's back button */}
      <button className="icon-btn" onClick={() => navigate(-1)} aria-label="Go back">
        <Icon name="back" />
      </button>
      <h1 className="h-small">{title}</h1>
      <span className="spacer" />
      {right}
    </header>
  )
}
