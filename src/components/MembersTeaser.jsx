import { Link } from 'react-router-dom'
import { Lock, LockOpen } from 'lucide-react'
import { useAuth } from '../auth/useAuth.js'
import { READINGS } from '../data/readings.js'

// Home-page invitation to the members-only reading room.
export default function MembersTeaser() {
  const { user } = useAuth()
  const Icon = user ? LockOpen : Lock

  return (
    <section className="section">
      <div className="members-teaser">
        <span className="members-badge" aria-hidden="true">
          <Icon size={22} strokeWidth={1.75} />
        </span>
        <p className="eyebrow">Members only</p>
        <h2>The reading room</h2>
        <p className="prose">
          {READINGS.length} guided readings that go deeper: verses side by side, a short reflection,
          and a practice to carry into your day.
        </p>
        <ul className="teaser-titles">
          {READINGS.map((r) => (
            <li key={r.slug}>{r.title}</li>
          ))}
        </ul>
        <Link to={user ? '/reading-room' : '/login'} className="button">
          {user ? 'Open the reading room' : 'Log in to read'}
        </Link>
      </div>
    </section>
  )
}
