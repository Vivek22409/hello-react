import { Link } from 'react-router-dom'
import HeroArt from '../components/HeroArt.jsx'
import Ornament from '../components/Ornament.jsx'
import TopicGrid from '../components/TopicGrid.jsx'
import Newsletter from '../components/Newsletter.jsx'
import MembersTeaser from '../components/MembersTeaser.jsx'
import { usePageTitle } from '../usePageTitle.js'
import { QUOTES } from '../data/quotes.js'
import { SITE } from '../site.js'

export default function Home() {
  usePageTitle()
  return (
    <>
      <section className="hero">
        <HeroArt />
        <h1>
          Collect quiet words &amp; find
          <br className="hide-small" /> your next good book
        </h1>
        <p className="lead">
          Verses from the Bhagavad Gita, the Upanishads, the Vedas, the Dhammapada, Kabir and more,
          sorted by the ideas they help us live with.
        </p>
        <Link to={`/quote/${QUOTES[0].slug}`} className="button">
          Start reading
        </Link>
      </section>

      <Ornament />

      <section className="section">
        <h2 className="section-title">Discover quotes by topic</h2>
        <TopicGrid />
      </section>

      <section className="section narrow">
        <h2>The story of {SITE.name}</h2>
        <p className="prose">
          {SITE.name} started as a notebook of lines worth rereading. Every quote here is chosen
          by a person, not a feed, and kept short enough to carry with you for the rest of the day.
        </p>
        <Link to="/about" className="text-link">
          Read the story →
        </Link>
      </section>

      <MembersTeaser />

      <Newsletter />
    </>
  )
}
