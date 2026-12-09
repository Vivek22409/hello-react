import { Link } from 'react-router-dom'
import { BookOpen, Feather, Sprout } from 'lucide-react'
import Ornament from '../components/Ornament.jsx'
import Newsletter from '../components/Newsletter.jsx'
import { usePageTitle } from '../usePageTitle.js'
import { SITE } from '../site.js'

const VALUES = [
  {
    icon: Feather,
    title: 'Beside the original',
    text: 'Every English rendering is shown with the original line, so you can hear the verse as it was first spoken.',
  },
  {
    icon: BookOpen,
    title: 'Back to the source',
    text: 'Each verse names its text, chapter and verse, so you can go and read the whole of it.',
  },
  {
    icon: Sprout,
    title: 'Small on purpose',
    text: 'A collection you can actually finish, growing slowly, one verse at a time.',
  },
]

export default function About() {
  usePageTitle('About')
  return (
    <>
      <section className="page-head">
        <h1>What is {SITE.name}?</h1>
        <p className="lead">
          A quiet corner of the internet for India’s timeless wisdom: verses from the Gita, the
          Upanishads, the Vedas, the Buddha, Tiruvalluvar, Kabir and Guru Nanak.
        </p>
      </section>

      <Ornament />

      <section className="section narrow">
        <h2>The story</h2>
        <p className="prose">
          These texts were sung, memorised and passed down for thousands of years before they
          were ever written. They still speak plainly about work, love, fear, change and the
          search for what lasts.
        </p>
        <p className="prose">
          {SITE.name} gathers short verses from them and sorts them by topic, so you can find the
          right words for the day you are having. Every verse points back to its source, so you
          can go and read the whole text.
        </p>
      </section>

      <section className="section">
        <ul className="value-grid">
          {VALUES.map((value) => {
            const Icon = value.icon
            return (
              <li key={value.title} className="value-card">
                <Icon size={28} strokeWidth={1.5} aria-hidden="true" />
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </li>
            )
          })}
        </ul>
      </section>

      <section className="section narrow center">
        <p className="prose">Know a line that belongs here?</p>
        <Link to="/contribute" className="button">
          Suggest a verse
        </Link>
      </section>

      <Newsletter />
    </>
  )
}
