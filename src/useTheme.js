import { useEffect } from 'react'
import { useStoredState } from './useStoredState.js'

// The same key is read by a tiny script in index.html, so the saved theme
// is applied before the page paints (no white flash in dark mode).
export const THEME_KEY = 'spiritual-adventure:theme'

export function useTheme() {
  const [theme, setTheme] = useStoredState(THEME_KEY, 'light')

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))
  return [theme, toggleTheme]
}
