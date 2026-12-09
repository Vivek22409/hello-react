import { Link, useParams } from 'react-router-dom'
import QuoteCard from '../components/QuoteCard.jsx'
import TopicGrid from '../components/TopicGrid.jsx'
import Newsletter from '../components/Newsletter.jsx'
import { usePageTitle } from '../usePageTitle.js'
import { getTopic } from '../data/topics.js'
import { quotesForTopic } from '../data/quotes.js'
import NotFound from './NotFound.jsx'

export default function Topic() {
  const { slug } = useParams()
  const topic = getTopic(slug)
  usePageTitle(topic ? `Verses on ${topic.name}` : 'Not found')
  if (!topic) return <NotFound />

  const quotes = quotesForTopic(slug)
  return (
    <>
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <ol>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/topics">Topics</Link>
          </li>
          <li aria-current="page">{topic.name}</li>
        </ol>
      </nav>

      <section className="page-head compact">
        <h1>Verses on {topic.name}</h1>
        <p className="lead">{topic.blurb}</p>
      </section>

      <section className="section">
        <div className="quote-grid">
          {quotes.map((q) => (
            <QuoteCard key={q.slug} quote={q} />
          ))}
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Explore other topics</h2>
        <TopicGrid exclude={slug} />
      </section>

      <Newsletter />
    </>
  )
}
