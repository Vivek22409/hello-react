import {
  BookOpen,
  Compass,
  HandHeart,
  Hammer,
  Heart,
  Mountain,
  Music,
  PenTool,
  Sparkles,
  Sprout,
  Sunrise,
  TreePine,
} from 'lucide-react'

export const TOPICS = [
  {
    slug: 'music',
    name: 'Music',
    icon: Music,
    blurb: 'On the sound that reaches the places words cannot, and why we keep humming long after the song ends.',
  },
  {
    slug: 'nature',
    name: 'Nature',
    icon: TreePine,
    blurb: 'Rivers, mountains and slow seasons: reminders that we are part of something older and more patient than ourselves.',
  },
  {
    slug: 'knowledge',
    name: 'Knowledge',
    icon: BookOpen,
    blurb: 'Curiosity, learning, and the humility of knowing how much we still do not know.',
  },
  {
    slug: 'strength',
    name: 'Strength',
    icon: Mountain,
    blurb: 'Quiet resilience: standing steady while the waves keep coming.',
  },
  {
    slug: 'change',
    name: 'Change',
    icon: Sprout,
    blurb: 'Everything flows. Words for growing, letting go, and becoming someone new.',
  },
  {
    slug: 'hope',
    name: 'Hope',
    icon: Sunrise,
    blurb: 'For the hour before dawn, when the light is promised but not yet here.',
  },
  {
    slug: 'design',
    name: 'Design',
    icon: PenTool,
    blurb: 'Making things useful and beautiful, and knowing what to leave out.',
  },
  {
    slug: 'acceptance',
    name: 'Acceptance',
    icon: HandHeart,
    blurb: 'Making peace with what is, so we can act wisely on what can be.',
  },
  {
    slug: 'purpose',
    name: 'Purpose',
    icon: Compass,
    blurb: 'The "why" that carries us through every "how".',
  },
  {
    slug: 'clarity',
    name: 'Clarity',
    icon: Sparkles,
    blurb: 'Thinking for ourselves, and the calm of a mind that sees clearly.',
  },
  {
    slug: 'work',
    name: 'Work',
    icon: Hammer,
    blurb: 'Craft, effort, and doing the work that is worth our days.',
  },
  {
    slug: 'love',
    name: 'Love',
    icon: Heart,
    blurb: 'The bond that makes two lives feel like one.',
  },
]

export const getTopic = (slug) => TOPICS.find((t) => t.slug === slug)
