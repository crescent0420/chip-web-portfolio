import { useEffect, useState } from 'react'

/** True once the page has scrolled more than `offset` pixels (or a function of the viewport). */
export function useScrolledPast(offset: number | (() => number)) {
  const [past, setPast] = useState(false)

  useEffect(() => {
    let queued = false
    const update = () => {
      queued = false
      const limit = typeof offset === 'function' ? offset() : offset
      setPast(window.scrollY > limit)
    }
    const schedule = () => {
      if (queued) return
      queued = true
      requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [offset])

  return past
}
