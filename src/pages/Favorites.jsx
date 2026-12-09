import { Link } from 'react-router-dom'
import { Heart } from 'lucide-react'
import QuoteCard from '../components/QuoteCard.jsx'
import { usePageTitle } from '../usePageTitle.js'
import { useFavorites } from '../favorites/useFavorites.js'
import { QUOTES } from '../data/quotes.js'

export default function Favorites() {
  usePageTitle('My favourites')
  const { slugs } = useFavorites()
  // Keep the saved order (newest first) and skip any verse that no longer exists.
  const saved = slugs.map((s) => QUOTES.find((q) => q.slug === s)).filter(Boolean)

  return (
    <>
      <section className="page-head compact">
        <h1>My favourites</h1>
        <p className="lead">
          {saved.length
            ? `${saved.length} saved ${saved.length === 1 ? 'verse' : 'verses'}, kept in this browser.`
            : 'Verses you save will appear here.'}
        </p>
      </section>

      <section className="section">
        {saved.length ? (
          <div className="quote-grid">
            {saved.map((q) => (
              <QuoteCard key={q.slug} quote={q} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <span className="empty-icon" aria-hidden="true">
              <Heart size={32} strokeWidth={1.5} />
            </span>
            <p>
              Tap the <Heart size={15} aria-label="heart" /> on any verse to save it for later.
            </p>
            <Link to="/quotes" className="button">
              Browse verses
            </Link>
          </div>
        )}
      </section>
    </>
  )
}
