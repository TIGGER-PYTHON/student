import { useEffect, useState, useCallback } from 'react'

/**
 * Minimal hash-based router — no dependency needed, and it works out of the
 * box on static hosts like GitHub Pages (no server rewrite rules required).
 */
export function useHashRoute(validRoutes, defaultRoute) {
  const readHash = useCallback(() => {
    const h = window.location.hash.replace('#', '')
    return validRoutes.includes(h) ? h : defaultRoute
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const [route, setRoute] = useState(readHash)

  useEffect(() => {
    const onHashChange = () => setRoute(readHash())
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [readHash])

  const navigate = useCallback((next) => {
    if (window.location.hash !== `#${next}`) {
      window.location.hash = next
    }
    setRoute(next)
  }, [])

  return [route, navigate]
}
