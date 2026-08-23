import { useEffect, useState } from 'react'

/** Persist a plain object of booleans (or any JSON-safe value) to localStorage. */
export function usePersistentState(storageKey, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const raw = localStorage.getItem(storageKey)
      return raw ? JSON.parse(raw) : initialValue
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(value))
    } catch {
      // Storage full or unavailable (e.g. private browsing) — fail silently.
    }
  }, [storageKey, value])

  return [value, setValue]
}
