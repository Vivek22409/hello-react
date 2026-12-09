import { Link } from 'react-router-dom'
import HeroArt from '../components/HeroArt.jsx'
import Ornament from '../components/Ornament.jsx'
import TopicGrid from '../components/TopicGrid.jsx'
import Newsletter from '../components/Newsletter.jsx'
import MembersTeaser from '../components/MembersTeaser.jsx'
import VerseOfTheDay from '../components/VerseOfTheDay.jsx'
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
          Timeless wisdom
          <br className="hide-small" /> for everyday life
        </h1>
        <p className="lead">
          {QUOTES.length} short verses from the Bhagavad Gita, the Upanishads, the Vedas, the
          Dhammapada, Kabir and more, sorted by the ideas they help us live with.
        </p>
        <div className="button-row">
          <Link to="/topics" className="button">
            Browse by topic
          </Link>
          <Link to="/quotes" className="button button-ghost">
            See all verses
          </Link>
        </div>
      </section>

      <VerseOfTheDay />

      <Ornament />

      <section className="section">
        <h2 className="section-title">Find verses by topic</h2>
        <TopicGrid />
      </section>

      <section className="section narrow">
        <h2>The story of {SITE.name}</h2>
        <p className="prose">
          These texts were passed down for thousands of years before they were written. {SITE.name}{' '}
          gathers short verses from them, shows each beside its original line, and points back to
          the chapter and verse so you can read further.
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
