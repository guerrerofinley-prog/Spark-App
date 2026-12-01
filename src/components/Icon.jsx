/*
  ICON: small line icons, drawn with SVG.

  Use it like this:   <Icon name="home" />   or   <Icon name="bell" size={18} />

  Each icon is one "path": a list of drawing moves (M = move, L = line, ...).
  You don't need to understand the letters and numbers.
  To add an icon: find one at lucide.dev, copy the "d" value of its <path>,
  and add a new line below, like:  star: 'M12 2l3 7h7l-6 4 2 7-6-4-6 4 2-7-6-4h7z',
*/
const ICONS = {
  home: 'M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
  tasks: 'M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01',
  plus: 'M12 5v14M5 12h14',
  progress: 'M4 20V10M10 20V4M16 20v-7M22 20H2',
  settings: 'M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M16 4v4M10 10v4M18 16v4',
  bell: 'M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0',
  back: 'M15 18l-6-6 6-6',
  up: 'M18 15l-6-6-6 6',
  check: 'M20 6 9 17l-5-5',
  play: 'M7 4v16l13-8z',
  pause: 'M7 4h4v16H7zM14 4h4v16h-4z',
  edit: 'M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z',
  trash: 'M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14',
  chevron: 'M9 18l6-6-6-6',
  x: 'M18 6 6 18M6 6l12 12',
  palette: 'M12 3a9 9 0 1 0 0 18c1 0 1.5-.8 1.5-1.5 0-.4-.2-.8-.4-1-.3-.3-.4-.7-.4-1 0-.8.7-1.5 1.5-1.5H16a5 5 0 0 0 5-5c0-4.4-4-8-9-8zM7.5 11h.01M10 7.5h.01M14 7.5h.01',
  timer: 'M12 21a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM12 9v4l2 2M9 2h6',
}

export default function Icon({ name, size = 22 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor" /* the icon takes the colour of the text around it */
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"    /* screen readers skip it; the button's label says what it does */
    >
      <path d={ICONS[name]} />
    </svg>
  )
}
