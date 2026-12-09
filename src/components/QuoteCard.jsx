import { Link } from 'react-router-dom'
import { getTopic } from '../data/topics.js'

export default function QuoteCard({ quote }) {
  const Icon = getTopic(quote.topics[0])?.icon
  return (
    <Link to={`/quote/${quote.slug}`} className="quote-card">
      {Icon && <Icon size={26} strokeWidth={1.5} aria-hidden="true" />}
      <p className="quote-card-text">{quote.text}</p>
      <p className="quote-card-author">{quote.author}</p>
    </Link>
  )
}
