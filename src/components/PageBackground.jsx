import { useLocation } from 'react-router-dom'
import lotus from '../assets/patterns/lotus.svg'
import mandala from '../assets/patterns/mandala.svg'
import leaf from '../assets/patterns/leaf.svg'
import diya from '../assets/patterns/diya.svg'

const PATTERNS = { lotus, mandala, leaf, diya }

// Which printed motif sits behind which part of the site.
function patternFor(path) {
  if (path === '/') return 'mandala'
  if (path.startsWith('/quote')) return 'lotus' // /quotes and /quote/…
  if (path.startsWith('/topics')) return 'leaf'
  if (path.startsWith('/reading-room') || path.startsWith('/favorites') || path === '/login') return 'diya'
  return 'lotus'
}

// A faint, repeating block-print pattern fixed behind the page.
// The motif is used as a mask, so its colour comes from the theme
// (light blue by day, softer blue in dark mode).
export default function PageBackground() {
  const { pathname } = useLocation()
  const name = patternFor(pathname)
  return (
    <div className="page-bg" aria-hidden="true">
      <div className="page-bg-print" data-pattern={name} style={{ '--pattern': `url("${PATTERNS[name]}")` }} />
    </div>
  )
}
