import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { usePageTitle } from '../usePageTitle.js'
import { QUOTES } from '../data/quotes.js'
import { getTopic } from '../data/topics.js'
import NotFound from './NotFound.jsx'

export default function Quote() {
  const { slug } = useParams()
  const index = QUOTES.findIndex((q) => q.slug === slug)
  const quote = QUOTES[index]
  const [shared, setShared] = useState(false)
  usePageTitle(quote ? `From ${quote.author}` : 'Not found')
  if (!quote) return <NotFound />

  const prev = QUOTES[(index - 1 + QUOTES.length) % QUOTES.length]
  const next = QUOTES[(index + 1) % QUOTES.length]
  const Icon = getTopic(quote.topics[0])?.icon

  const share = async () => {
    const url = window.location.href
    try {
      if (navigator.share) {
        await navigator.share({ title: `From ${quote.author}`, text: quote.text, url })
        return
      }
      await navigator.clipboard.writeText(url)
      setShared(true)
      setTimeout(() => setShared(false), 2000)
    } catch {
      // The person closed the share sheet; nothing to do.
    }
  }

  return (
    <section className="quote-page">
      {Icon && (
        <span className="quote-icon" aria-hidden="true">
          <Icon size={44} strokeWidth={1.25} />
        </span>
      )}

      <figure>
        <blockquote className="quote-text">{quote.text}</blockquote>
        {quote.original && <p className="quote-original">{quote.original}</p>}
        <figcaption className="quote-meta">
          <span>{quote.author}</span>
          <span aria-hidden="true">・</span>
          <span>{quote.source}</span>
        </figcaption>
      </figure>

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
        <Link to={`/quote/${prev.slug}`} className="round-button" aria-label="Previous quote">
          <ArrowLeft size={20} />
        </Link>
        <button type="button" className="button" onClick={share}>
          {shared ? 'Link copied' : 'Share'}
        </button>
        <Link to={`/quote/${next.slug}`} className="round-button" aria-label="Next quote">
          <ArrowRight size={20} />
        </Link>
      </div>
    </section>
  )
}
