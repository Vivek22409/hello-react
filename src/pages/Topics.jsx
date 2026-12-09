import Ornament from '../components/Ornament.jsx'
import TopicGrid from '../components/TopicGrid.jsx'
import Newsletter from '../components/Newsletter.jsx'
import { usePageTitle } from '../usePageTitle.js'

export default function Topics() {
  usePageTitle('Topics')
  return (
    <>
      <section className="page-head">
        <h1>Explore verses by topic</h1>
        <p className="lead">Twelve ideas to wander through. Pick whichever one you need today.</p>
      </section>
      <Ornament />
      <section className="section">
        <TopicGrid />
      </section>
      <Newsletter />
    </>
  )
}
