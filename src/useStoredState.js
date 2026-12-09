import { useEffect, useState } from 'react'

// Like useState, but the value is saved in this browser (localStorage)
// and comes back on the next visit.
export function useStoredState(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key)
      return saved === null ? initial : JSON.parse(saved)
    } catch {
      return initial
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Storage is full or blocked (private mode); the value still works for this visit.
    }
  }, [key, value])

  return [value, setValue]
}
