import { Heart } from 'lucide-react'
import { useFavorites } from '../favorites/useFavorites.js'

// Heart toggle. `compact` is the round icon used on cards;
// otherwise it is a labelled pill ("Save" / "Saved").
export default function FavoriteButton({ slug, compact = false }) {
  const { isFavorite, toggle } = useFavorites()
  const saved = isFavorite(slug)

  return (
    <button
      type="button"
      className={`${compact ? 'card-fav' : 'tool-button'}${saved ? ' is-saved' : ''}`}
      aria-pressed={saved}
      aria-label={saved ? 'Remove from favourites' : 'Save to favourites'}
      title={saved ? 'Remove from favourites' : 'Save to favourites'}
      onClick={() => toggle(slug)}
    >
      <Heart size={compact ? 18 : 16} fill={saved ? 'currentColor' : 'none'} aria-hidden="true" />
      {!compact && <span>{saved ? 'Saved' : 'Save'}</span>}
    </button>
  )
}
