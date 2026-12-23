import { useEffect, useState } from 'react'
import { prefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { useScrolledPast } from '../../hooks/useScrolledPast'
import { useT } from '../../i18n'

const oneScreen = () => window.innerHeight * 0.9

/**
 * Appears after about one screen of scrolling. Returns to the top (instantly with reduced
 * motion) and moves keyboard focus to <main>. Steps aside while the footer's own
 * "Back to top" link (marked data-back-to-top-link) is on screen.
 */
export function BackToTop() {
  const t = useT()
  const scrolled = useScrolledPast(oneScreen)
  const [footerLinkVisible, setFooterLinkVisible] = useState(false)

  useEffect(() => {
    const link = document.querySelector('[data-back-to-top-link]')
    if (!link || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(([entry]) => setFooterLinkVisible(entry.isIntersecting))
    io.observe(link)
    return () => io.disconnect()
  }, [])

  const goTop = () => {
    const main = document.getElementById('main')
    const focusMain = () => main?.focus({ preventScroll: true })
    if (prefersReducedMotion()) {
      window.scrollTo({ top: 0, behavior: 'auto' })
      focusMain()
      return
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
    let done = false
    const finish = () => {
      if (done) return
      done = true
      window.removeEventListener('scrollend', finish)
      focusMain()
    }
    window.addEventListener('scrollend', finish)
    window.setTimeout(finish, 1500)
  }

  return (
    <button
      type="button"
      className={`back-to-top ${scrolled && !footerLinkVisible ? 'is-visible' : ''}`}
      aria-label={t.common.backToTop}
      title={t.common.backToTop}
      onClick={goTop}
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
        <path d="M12 19V5" />
        <path d="m5 12 7-7 7 7" />
      </svg>
    </button>
  )
}
