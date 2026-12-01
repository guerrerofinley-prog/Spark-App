/*
  PROGRESS BAR: a grey track with a coloured fill.

  Use it like this:   <ProgressBar percent={60} label="Homework progress" />
  Used by: TaskCard.jsx and TaskDetail.jsx
*/
export default function ProgressBar({ percent, label }) {
  return (
    <div
      className="bar-track"
      role="progressbar"          /* tells screen readers what this is */
      aria-label={label}
      aria-valuenow={percent}
      aria-valuemin="0"
      aria-valuemax="100"
    >
      {/* The fill's width is the percent, e.g. width: 60% */}
      <div className="bar-fill" style={{ width: percent + '%' }} />
    </div>
  )
}
