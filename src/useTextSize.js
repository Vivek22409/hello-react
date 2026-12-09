import { useStoredState } from './useStoredState.js'

// Verse text size steps (1 = normal). Remembered in this browser.
const SIZES = [0.85, 1, 1.15, 1.3, 1.5]

export function useTextSize() {
  const [index, setIndex] = useStoredState('spiritual-adventure:text-size', 1)
  const safe = Math.min(Math.max(Number(index) || 0, 0), SIZES.length - 1)
  return {
    scale: SIZES[safe],
    canShrink: safe > 0,
    canGrow: safe < SIZES.length - 1,
    shrink: () => setIndex(Math.max(safe - 1, 0)),
    grow: () => setIndex(Math.min(safe + 1, SIZES.length - 1)),
  }
}
