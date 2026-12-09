import { useNavigate, useSearchParams } from 'react-router-dom'
import { Search, Shuffle, X } from 'lucide-react'
import QuoteCard from '../components/QuoteCard.jsx'
import { usePageTitle } from '../usePageTitle.js'
import { QUOTES } from '../data/quotes.js'
import { COLLECTIONS, collectionOf, plain, randomVerse } from '../data/collections.js'

// All verses, with a search box and filter chips by source text.
// The search and filter live in the URL (?q=…&from=…) so the back button
// and shared links keep them.
export default function Quotes() {
  usePageTitle('All verses')
  const [params, setParams] = useSearchParams()
  const navigate = useNavigate()
  const query = params.get('q') || ''
  const from = params.get('from') || ''

  const update = (key, value) => {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
  }

  const words = plain(query).split(/\s+/).filter(Boolean)
  const results = QUOTES.filter((q) => {
    if (from && collectionOf(q) !== from) return false
    if (!words.length) return true
    const haystack = plain([q.text, q.original, q.author, q.source].filter(Boolean).join(' '))
    return words.every((w) => haystack.includes(w))
  })

  const filtered = Boolean(query || from)

  return (
    <>
      <section className="page-head compact">
        <h1>All verses</h1>
        <p className="lead">Search by a word, or pick a text to narrow the list.</p>
        <button type="button" className="button button-small button-ghost surprise" onClick={() => navigate(`/quote/${randomVerse().slug}`)}>
          <Shuffle size={16} aria-hidden="true" />
          Surprise me
        </button>
      </section>

      <section className="section">
        <div className="finder">
          <label className="search-box">
            <Search size={18} aria-hidden="true" />
            <span className="visually-hidden">Search verses</span>
            <input
              type="search"
              placeholder="Search, e.g. “mind”, “love”, “Kabir”"
              value={query}
              onChange={(e) => update('q', e.target.value)}
            />
            {query && (
              <button type="button" className="search-clear" aria-label="Clear search" onClick={() => update('q', '')}>
                <X size={16} />
              </button>
            )}
          </label>

          <div className="chip-row filter-row" role="group" aria-label="Filter by text">
            <button
              type="button"
              className={`chip filter-chip${!from ? ' is-active' : ''}`}
              aria-pressed={!from}
              onClick={() => update('from', '')}
            >
              All texts
            </button>
            {COLLECTIONS.map((c) => (
              <button
                key={c.name}
                type="button"
                className={`chip filter-chip${from === c.name ? ' is-active' : ''}`}
                aria-pressed={from === c.name}
                onClick={() => update('from', from === c.name ? '' : c.name)}
              >
                {c.name} <span className="chip-count">{c.count}</span>
              </button>
            ))}
          </div>

          <p className="result-count" role="status">
            {filtered
              ? `${results.length} of ${QUOTES.length} verses`
              : `${QUOTES.length} verses`}
            {filtered && (
              <button type="button" className="text-link reset-link" onClick={() => setParams({}, { replace: true })}>
                Clear filters
              </button>
            )}
          </p>
        </div>

        {results.length ? (
          <div className="quote-grid">
            {results.map((q) => (
              <QuoteCard key={q.slug} quote={q} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <p>No verses match “{query}”{from ? ` in ${from}` : ''}.</p>
            <button type="button" className="button button-ghost" onClick={() => setParams({}, { replace: true })}>
              Show all verses
            </button>
          </div>
        )}
      </section>
    </>
  )
}
