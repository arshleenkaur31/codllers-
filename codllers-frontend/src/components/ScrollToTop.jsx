import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import Lenis from 'lenis'

export default function ScrollToTop() {
  const { pathname, state } = useLocation()
  
  useEffect(() => {
    // If there's a specific scroll target (like #faq), let the page component handle it
    if (state && state.scrollTo) return

    // Immediately scroll window to top
    // This handles native scroll
    window.scrollTo(0, 0)
    
  }, [pathname, state])

  return null
}
