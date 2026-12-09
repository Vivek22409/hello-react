import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { usePageTitle } from '../usePageTitle.js'
import { QUOTES } from '../data/quotes.js'
import { getTopic } from '../data/topics.js'
import { useTextSize } from '../useTextSize.js'
import VerseTools from '../components/VerseTools.jsx'
import { copyText } from '../copyText.js'
import NotFound from './NotFound.jsx'

export default function Quote() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const index = QUOTES.findIndex((q) => q.slug === slug)
  const quote = QUOTES[index]
  const [shared, setShared] = useState(false)
  const textSize = useTextSize()
  usePageTitle(quote ? `From ${quote.author}` : 'Not found')

  const prev = QUOTES[(index - 1 + QUOTES.length) % QUOTES.length]
  const next = QUOTES[(index + 1) % QUOTES.length]

  // ← and → keys move between verses (ignored while typing in a field).
  useEffect(() => {
    if (!quote) return
    const onKey = (e) => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return
      if (e.target.closest('input, textarea, select, [contenteditable]')) return
      if (e.key === 'ArrowLeft') navigate(`/quote/${prev.slug}`)
      if (e.key === 'ArrowRight') navigate(`/quote/${next.slug}`)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [quote, prev, next, navigate])

  if (!quote) return <NotFound />

  const Icon = getTopic(quote.topics[0])?.icon

  const share = async () => {
    const url = window.location.href
    try {
      if (navigator.share) {
        await navigator.share({ title: `From ${quote.author}`, text: quote.text, url })
        return
      }
      if (await copyText(url)) {
        setShared(true)
        setTimeout(() => setShared(false), 2000)
      }
    } catch {
      // The person closed the share sheet; nothing to do.
    }
  }

  return (
    <section className="quote-page">
      <div className="quote-crumbs">
        <Link to="/quotes" className="text-link">
          ← All verses
        </Link>
        <span className="quote-position">
          Verse {index + 1} of {QUOTES.length}
        </span>
      </div>

      {Icon && (
        <span className="quote-icon" aria-hidden="true">
          <Icon size={44} strokeWidth={1.25} />
        </span>
      )}

      <figure style={{ '--verse-scale': textSize.scale }}>
        <blockquote className="quote-text">{quote.text}</blockquote>
        {quote.original && <p className="quote-original">{quote.original}</p>}
        <figcaption className="quote-meta">
          <span>{quote.author}</span>
          <span aria-hidden="true">・</span>
          <span>{quote.source}</span>
        </figcaption>
      </figure>

      <VerseTools quote={quote} textSize={textSize} />

      <div className="quote-topics">
        <p className="eyebrow">· · · Topics · · ·</p>
        <ul className="chip-row">
          {quote.topics.map((t) => (
            <li key={t}>
              <Link to={`/topics/${t}`} className="chip">
                {getTopic(t)?.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="quote-nav">
        <Link to={`/quote/${prev.slug}`} className="nav-step" aria-label="Previous verse">
          <span className="round-button" aria-hidden="true">
            <ArrowLeft size={20} />
          </span>
          <span className="nav-step-label">Previous</span>
        </Link>
        <button type="button" className="button" onClick={share}>
          {shared ? 'Link copied' : 'Share'}
        </button>
        <Link to={`/quote/${next.slug}`} className="nav-step is-next" aria-label="Next verse">
          <span className="nav-step-label">Next</span>
          <span className="round-button" aria-hidden="true">
            <ArrowRight size={20} />
          </span>
        </Link>
      </div>
      <p className="key-hint">Tip: use the ← → keys to move between verses.</p>
    </section>
  )
}
