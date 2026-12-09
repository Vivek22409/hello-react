import {
  BookOpen,
  Compass,
  Flame,
  HandHeart,
  Hammer,
  Heart,
  Mountain,
  Scale,
  Sparkles,
  Sprout,
  Sunrise,
  TreePine,
} from 'lucide-react'

export const TOPICS = [
  {
    slug: 'devotion',
    name: 'Devotion',
    icon: Flame,
    blurb: 'Bhakti: the offering of a leaf, a flower, a little water, and a whole heart.',
  },
  {
    slug: 'nature',
    name: 'Nature',
    icon: TreePine,
    blurb: 'The Earth as mother, the divine in water, moon and sun, and fruit that ripens in its season.',
  },
  {
    slug: 'knowledge',
    name: 'Knowledge',
    icon: BookOpen,
    blurb: 'Jñāna: the learning that purifies, and the wisdom to live by what we learn.',
  },
  {
    slug: 'strength',
    name: 'Strength',
    icon: Mountain,
    blurb: 'Rising by one’s own effort, conquering oneself, and standing firm in truth.',
  },
  {
    slug: 'change',
    name: 'Change',
    icon: Sprout,
    blurb: 'Bodies, seasons and fortunes pass. What we do, we become, and the Self remains.',
  },
  {
    slug: 'hope',
    name: 'Hope',
    icon: Sunrise,
    blurb: 'From darkness to light: the promise that dharma returns whenever it is needed.',
  },
  {
    slug: 'dharma',
    name: 'Dharma',
    icon: Scale,
    blurb: 'Right action and right living: truth, non-violence, and the duty that is truly one’s own.',
  },
  {
    slug: 'acceptance',
    name: 'Acceptance',
    icon: HandHeart,
    blurb: 'Equanimity in pleasure and pain, success and failure, and patience with what comes and goes.',
  },
  {
    slug: 'purpose',
    name: 'Purpose',
    icon: Compass,
    blurb: 'Arise and awake: walking one’s own path, and knowing what the journey is for.',
  },
  {
    slug: 'clarity',
    name: 'Clarity',
    icon: Sparkles,
    blurb: 'Stilling the mind, seeing the Self, and the quiet witness within.',
  },
  {
    slug: 'work',
    name: 'Work',
    icon: Hammer,
    blurb: 'Karma yoga: doing the work in front of us well, without clinging to its fruits.',
  },
  {
    slug: 'love',
    name: 'Love',
    icon: Heart,
    blurb: 'Prema: the two and a half letters that make us wise, and a world that is one family.',
  },
]

export const getTopic = (slug) => TOPICS.find((t) => t.slug === slug)
