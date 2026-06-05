import { useEffect } from 'react'

/**
 * Adds `.is-visible` to every `.reveal` element when it scrolls into view.
 * Used for the staggered fade-up animations throughout the page.
 */
export default function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')

    // Fallback for environments without IntersectionObserver: just show everything.
    if (typeof IntersectionObserver === 'undefined') {
      els.forEach((el) => el.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -60px 0px' },
    )

    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}
