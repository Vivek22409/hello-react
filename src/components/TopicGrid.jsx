import { Link } from 'react-router-dom'
import { TOPICS } from '../data/topics.js'

export default function TopicGrid({ exclude }) {
  const topics = exclude ? TOPICS.filter((t) => t.slug !== exclude) : TOPICS
  return (
    <ul className="topic-grid">
      {topics.map((topic) => {
        const Icon = topic.icon
        return (
          <li key={topic.slug}>
            <Link to={`/topics/${topic.slug}`} className="topic-tile">
              <Icon size={28} strokeWidth={1.5} aria-hidden="true" />
              <span>
                <span className="topic-on">On </span>
                {topic.name}
              </span>
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
