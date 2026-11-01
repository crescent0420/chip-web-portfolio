import { useEffect, useState } from 'react'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

/**
 * Cycles through words every 2.6s. Screen readers get the full list once instead;
 * with reduced motion the first word stays.
 */
export function Rotator({ words, className = '' }: { words: string[]; className?: string }) {
  const reduceMotion = usePrefersReducedMotion()
  const [{ active, leaving }, setState] = useState<{ active: number; leaving: number | null }>({ active: 0, leaving: null })

  useEffect(() => {
    if (reduceMotion || words.length < 2) return
    const id = setInterval(() => {
      setState(({ active }) => ({ active: (active + 1) % words.length, leaving: active }))
    }, 2600)
    return () => clearInterval(id)
  }, [reduceMotion, words.length])

  return (
    <>
      <span className={`rotator ${className}`} aria-hidden="true">
        {words.map((word, i) => (
          <span key={word} className={i === active ? 'is-active' : i === leaving ? 'is-leaving' : undefined}>
            {word}
          </span>
        ))}
      </span>
      <span className="sr-only">{words.join(', ')}</span>
    </>
  )
}
