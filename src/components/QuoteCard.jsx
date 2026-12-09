import { Link } from 'react-router-dom'
import { getTopic } from '../data/topics.js'
import FavoriteButton from './FavoriteButton.jsx'

export default function QuoteCard({ quote }) {
  const Icon = getTopic(quote.topics[0])?.icon
  return (
    <div className="quote-card-wrap">
      <Link to={`/quote/${quote.slug}`} className="quote-card">
        {Icon && <Icon size={26} strokeWidth={1.5} aria-hidden="true" />}
        <p className="quote-card-text">{quote.text}</p>
        <p className="quote-card-author">{quote.author}</p>
      </Link>
      {/* Sits on top of the card, outside the link (a button can't go inside a link). */}
      <FavoriteButton slug={quote.slug} compact />
    </div>
  )
}
