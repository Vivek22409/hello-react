import { Link } from 'react-router-dom'
import { TOPICS } from '../data/topics.js'
import { quotesForTopic } from '../data/quotes.js'

export default function TopicGrid({ exclude }) {
  const topics = exclude ? TOPICS.filter((t) => t.slug !== exclude) : TOPICS
  return (
    <ul className="topic-grid">
      {topics.map((topic) => {
        const Icon = topic.icon
        const count = quotesForTopic(topic.slug).length
        return (
          <li key={topic.slug}>
            <Link to={`/topics/${topic.slug}`} className="topic-tile">
              <Icon size={28} strokeWidth={1.5} aria-hidden="true" />
              <span>
                <span className="topic-on">On </span>
                {topic.name}
              </span>
              <span className="topic-count">
                {count} {count === 1 ? 'verse' : 'verses'}
              </span>
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
