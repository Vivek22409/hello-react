import { Sprout } from 'lucide-react'
import Ornament from '../components/Ornament.jsx'
import { useAuth } from '../auth/useAuth.js'
import { usePageTitle } from '../usePageTitle.js'
import { READINGS } from '../data/readings.js'

// Members-only page. Wrapped in <RequireAuth> in App.jsx.
export default function ReadingRoom() {
  const { user } = useAuth()
  usePageTitle('Reading room')
  const firstName = user.name.split(' ')[0]

  return (
    <>
      <section className="page-head">
        <p className="eyebrow">Members only</p>
        <h1>The reading room</h1>
        <p className="lead">
          Welcome, {firstName}. Five guided readings, each with verses, a short reflection and a
          practice for the day. Take one at a time.
        </p>
      </section>

      <Ornament />

      <section className="section narrow">
        <ol className="reading-list">
          {READINGS.map((r, i) => (
            <li key={r.slug} className="reading-card" id={r.slug}>
              <p className="eyebrow">Reading {i + 1}</p>
              <h2>{r.title}</h2>

              {r.verses.map((v) => (
                <figure key={v.source} className="reading-verse">
                  <blockquote>{v.text}</blockquote>
                  <figcaption>{v.source}</figcaption>
                </figure>
              ))}

              {r.reflection.map((p) => (
                <p key={p.slice(0, 24)} className="prose">
                  {p}
                </p>
              ))}

              <div className="practice">
                <p className="practice-title">
                  <Sprout size={18} strokeWidth={1.75} aria-hidden="true" /> Practice for today
                </p>
                <p>{r.practice}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </>
  )
}
