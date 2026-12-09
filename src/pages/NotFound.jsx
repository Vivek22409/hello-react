import { Link } from 'react-router-dom'
import { usePageTitle } from '../usePageTitle.js'

export default function NotFound() {
  usePageTitle('Not found')
  return (
    <section className="page-head">
      <h1>Page not found</h1>
      <p className="lead">This page has slipped out of the notebook. Let’s take you somewhere better.</p>
      <Link to="/" className="button">
        Back home
      </Link>
    </section>
  )
}
