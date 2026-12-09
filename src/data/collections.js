import { QUOTES } from './quotes.js'

// Groups each verse into the text (or family of texts) it comes from,
// for the filter chips on the Verses page.
export function collectionOf(quote) {
  const a = quote.author
  if (a === 'Bhagavad Gita') return 'Bhagavad Gita'
  if (a.includes('Upaniṣad')) return 'Upanishads'
  if (a.includes('Veda')) return 'Vedas'
  if (a === 'The Dhammapada') return 'Dhammapada'
  if (a.startsWith('Yoga Sūtras')) return 'Yoga Sutras'
  if (a === 'Tiruvalluvar') return 'Tirukkural'
  if (a === 'Kabir') return 'Kabir'
  if (a === 'Guru Nanak') return 'Guru Nanak'
  return 'Other texts'
}

// Collection names in a sensible reading order, each with its verse count.
const ORDER = [
  'Bhagavad Gita',
  'Upanishads',
  'Vedas',
  'Dhammapada',
  'Yoga Sutras',
  'Tirukkural',
  'Kabir',
  'Guru Nanak',
  'Other texts',
]

export const COLLECTIONS = ORDER.map((name) => ({
  name,
  count: QUOTES.filter((q) => collectionOf(q) === name).length,
})).filter((c) => c.count > 0)

// The same verse all day, a different one each day.
export function verseOfTheDay(date = new Date()) {
  const day = Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000)
  return QUOTES[day % QUOTES.length]
}

// Lower-case and strip accents, so "upanisad" finds "Upaniṣad".
export const plain = (s) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()

// A random verse, never the one you are already reading.
export function randomVerse(exceptSlug) {
  const pool = QUOTES.filter((q) => q.slug !== exceptSlug)
  return pool[Math.floor(Math.random() * pool.length)]
}
