import { useEffect, useRef, type RefObject } from 'react'
import { useLocation } from 'react-router'
import { prefersReducedMotion } from './usePrefersReducedMotion'

/**
 * Page-level motion and focus, run once per route:
 * - replays the headline line reveal (`.line-mask`, driven by `is-loaded` on <body>);
 * - fades in `.reveal` elements as they scroll into view. When one reveals, everything
 *   before it reveals too, so jumping to an anchor never leaves hidden content above.
 *   Elements added later (e.g. after filtering) are picked up automatically;
 * - after client-side navigation, moves focus to <main> so keyboard and screen-reader
 *   users start at the new page's content.
 */
export function usePageEffects(main: RefObject<HTMLElement | null>) {
  const { pathname } = useLocation()
  const firstRender = useRef(true)

  useEffect(() => {
    const body = document.body
    body.classList.remove('is-loaded')
    const frame = requestAnimationFrame(() => requestAnimationFrame(() => body.classList.add('is-loaded')))

    if (!firstRender.current) main.current?.focus({ preventScroll: true })
    firstRender.current = false

    return () => cancelAnimationFrame(frame)
  }, [pathname, main])

  useEffect(() => {
    const root = main.current
    if (!root) return
    const all = () => Array.from(root.querySelectorAll<HTMLElement>('.reveal'))

    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      const showAll = () => all().forEach((el) => el.classList.add('is-in'))
      showAll()
      const mo = new MutationObserver(showAll)
      mo.observe(root, { childList: true, subtree: true })
      return () => mo.disconnect()
    }

    const io = new IntersectionObserver(
      (entries) => {
        const reveals = all()
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const index = reveals.indexOf(entry.target as HTMLElement)
          for (let i = 0; i <= index; i++) reveals[i].classList.add('is-in')
          io.unobserve(entry.target)
        })
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    const observeNew = () => all().forEach((el) => !el.classList.contains('is-in') && io.observe(el))
    observeNew()
    const mo = new MutationObserver(observeNew)
    mo.observe(root, { childList: true, subtree: true })

    return () => {
      io.disconnect()
      mo.disconnect()
    }
  }, [pathname, main])
}
