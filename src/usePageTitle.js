import { useEffect } from 'react'
import { SITE } from './site.js'

// Sets the browser tab title for a page.
export function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} · ${SITE.name}` : `${SITE.name} · ${SITE.tagline}`
  }, [title])
}
