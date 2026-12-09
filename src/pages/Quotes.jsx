import Ornament from '../components/Ornament.jsx'
import QuoteCard from '../components/QuoteCard.jsx'
import { usePageTitle } from '../usePageTitle.js'
import { QUOTES } from '../data/quotes.js'

export default function Quotes() {
  usePageTitle('All quotes')
  return (
    <>
      <section className="page-head">
        <h1>All quotes</h1>
        <p className="lead">Every line in the collection, {QUOTES.length} so far. Open one to read it slowly.</p>
      </section>
      <Ornament />
      <section className="section">
        <div className="quote-grid">
          {QUOTES.map((q) => (
            <QuoteCard key={q.slug} quote={q} />
          ))}
        </div>
      </section>
    </>
  )
}
