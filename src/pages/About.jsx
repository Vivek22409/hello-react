import { Link } from 'react-router-dom'
import { BookOpen, Feather, Sprout } from 'lucide-react'
import Ornament from '../components/Ornament.jsx'
import Newsletter from '../components/Newsletter.jsx'
import { usePageTitle } from '../usePageTitle.js'
import { SITE } from '../site.js'

const VALUES = [
  {
    icon: Feather,
    title: 'Chosen by hand',
    text: 'No feeds and no generated filler. Every line is read, checked and picked by a person.',
  },
  {
    icon: BookOpen,
    title: 'Back to the source',
    text: 'Each quote names its author and where it comes from, so you can go and read the whole book.',
  },
  {
    icon: Sprout,
    title: 'Small on purpose',
    text: 'A collection you can actually finish, growing slowly, one good line at a time.',
  },
]

export default function About() {
  usePageTitle('About')
  return (
    <>
      <section className="page-head">
        <h1>What is {SITE.name}?</h1>
        <p className="lead">
          A quiet corner of the internet for words that have lasted, from people who lived long
          before us and some who are still writing today.
        </p>
      </section>

      <Ornament />

      <section className="section narrow">
        <h2>The story</h2>
        <p className="prose">
          It began with a habit: copying a sentence from a book into a notebook whenever it made
          me stop and read it twice. After a few years the notebook was full, and it felt wrong to
          keep it on a shelf.
        </p>
        <p className="prose">
          {SITE.name} is that notebook, opened up. It is organised by topic so you can find the
          right words for the day you are having, and every quote points back to its source so you
          can find your next good book.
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
          Suggest a quote
        </Link>
      </section>

      <Newsletter />
    </>
  )
}
