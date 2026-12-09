import { useState } from 'react'
import { Check, Circle, CircleCheck, Sprout } from 'lucide-react'
import { useAuth } from '../auth/useAuth.js'
import { usePageTitle } from '../usePageTitle.js'
import { READINGS } from '../data/readings.js'

// Which readings this member has marked as read, saved in this browser.
function useReadProgress(email) {
  const key = `spiritual-adventure:read:${email}`
  const [done, setDone] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? []
    } catch {
      return []
    }
  })
  const toggle = (slug) => {
    const next = done.includes(slug) ? done.filter((s) => s !== slug) : [...done, slug]
    localStorage.setItem(key, JSON.stringify(next))
    setDone(next)
  }
  return [done, toggle]
}

// Members-only page. Wrapped in <RequireAuth> in App.jsx.
export default function ReadingRoom() {
  const { user } = useAuth()
  usePageTitle('Reading room')
  const firstName = user.name.split(' ')[0]
  const [done, toggle] = useReadProgress(user.email)
  const readCount = READINGS.filter((r) => done.includes(r.slug)).length
  const nextUp = READINGS.find((r) => !done.includes(r.slug))

  return (
    <>
      <section className="page-head compact">
        <p className="eyebrow">Members only</p>
        <h1>The reading room</h1>
        <p className="lead">
          Welcome, {firstName}. {READINGS.length} guided readings, each with verses, a short
          reflection and a practice for the day. Take one at a time.
        </p>
      </section>

      <section className="section narrow">
        <div className="progress-card">
          <div className="progress-head">
            <strong>
              {readCount} of {READINGS.length} read
            </strong>
            {nextUp ? (
              <a href={`#${nextUp.slug}`} className="text-link">
                Continue with “{nextUp.title}” →
              </a>
            ) : (
              <span className="progress-done">All done. Wonderful!</span>
            )}
          </div>
          <div
            className="progress-bar"
            role="progressbar"
            aria-label="Readings completed"
            aria-valuemin={0}
            aria-valuemax={READINGS.length}
            aria-valuenow={readCount}
          >
            <span style={{ width: `${(readCount / READINGS.length) * 100}%` }} />
          </div>
          <ol className="reading-toc">
            {READINGS.map((r, i) => {
              const isDone = done.includes(r.slug)
              const Icon = isDone ? CircleCheck : Circle
              return (
                <li key={r.slug}>
                  <a href={`#${r.slug}`} className={isDone ? 'is-done' : ''}>
                    <Icon size={16} strokeWidth={1.75} aria-hidden="true" />
                    {i + 1}. {r.title}
                    {isDone && <span className="visually-hidden"> (read)</span>}
                  </a>
                </li>
              )
            })}
          </ol>
        </div>

        <ol className="reading-list">
          {READINGS.map((r, i) => {
            const isDone = done.includes(r.slug)
            return (
              <li key={r.slug} className={`reading-card${isDone ? ' is-done' : ''}`} id={r.slug}>
                <p className="eyebrow">
                  Reading {i + 1} of {READINGS.length}
                </p>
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

                <button
                  type="button"
                  className={`button button-small mark-read${isDone ? ' button-ghost' : ''}`}
                  aria-pressed={isDone}
                  onClick={() => toggle(r.slug)}
                >
                  {isDone ? (
                    <>
                      <Check size={16} aria-hidden="true" /> Read · undo
                    </>
                  ) : (
                    'Mark as read'
                  )}
                </button>
              </li>
            )
          })}
        </ol>
      </section>
    </>
  )
}
