import { useCallback, useMemo } from 'react'
import { FavoritesContext } from './FavoritesContext.js'
import { useStoredState } from '../useStoredState.js'

// Saved verses (by slug), newest first. Kept in this browser, no login needed.
export default function FavoritesProvider({ children }) {
  const [slugs, setSlugs] = useStoredState('spiritual-adventure:favorites', [])

  const toggle = useCallback(
    (slug) => setSlugs((list) => (list.includes(slug) ? list.filter((s) => s !== slug) : [slug, ...list])),
    [setSlugs],
  )

  const value = useMemo(
    () => ({ slugs, isFavorite: (slug) => slugs.includes(slug), toggle }),
    [slugs, toggle],
  )

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>
}
