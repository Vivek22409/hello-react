import { useState } from 'react'
import { Mail } from 'lucide-react'

// Front-end only: the address is not sent anywhere yet.
// Connect a newsletter service (e.g. Buttondown, Kit, Mailchimp) in onSubmit.
export default function Newsletter() {
  const [done, setDone] = useState(false)

  const onSubmit = (e) => {
    e.preventDefault()
    setDone(true)
  }

  return (
    <section className="section">
      <div className="letter-card">
        <span className="letter-stamp" aria-hidden="true">
          <Mail size={26} strokeWidth={1.5} />
        </span>
        <h2>The letters</h2>
        <p>
          Every Friday evening, a short note with the week’s new quotes, so you can slow down and
          read them in your own time.
        </p>
        {done ? (
          <p className="form-success" role="status">
            Thank you, you’re on the list.
          </p>
        ) : (
          <form className="pill-form" onSubmit={onSubmit}>
            <label htmlFor="newsletter-email" className="visually-hidden">
              Email address
            </label>
            <input id="newsletter-email" type="email" required placeholder="Your email address" />
            <button type="submit" className="button">
              Subscribe
            </button>
          </form>
        )}
        <p className="fine-print">One email a week. Unsubscribe any time.</p>
      </div>
    </section>
  )
}
