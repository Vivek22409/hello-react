import { Link } from 'react-router-dom'
import { CalendarDays } from 'lucide-react'
import { verseOfTheDay } from '../data/collections.js'

// A verse right on the home page, so visitors read something straight away.
export default function VerseOfTheDay() {
  const verse = verseOfTheDay()
  const today = new Date().toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' })

  return (
    <section className="section" aria-labelledby="votd-title">
      <div className="votd">
        <p className="eyebrow votd-eyebrow" id="votd-title">
          <CalendarDays size={16} strokeWidth={1.75} aria-hidden="true" />
          Verse of the day · {today}
        </p>
        <blockquote className="votd-text">{verse.text}</blockquote>
        {verse.original && <p className="quote-original">{verse.original}</p>}
        <p className="votd-meta">
          {verse.author} · {verse.source}
        </p>
        <Link to={`/quote/${verse.slug}`} className="text-link">
          Open this verse →
        </Link>
      </div>
    </section>
  )
}
