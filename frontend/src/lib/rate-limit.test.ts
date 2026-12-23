import { describe, expect, it } from 'vitest'
import { createRateLimiter } from './rate-limit'

describe('createRateLimiter', () => {
  it('allows the limit, refuses the next, and frees up after the window', () => {
    let time = 0
    const limiter = createRateLimiter({ limit: 5, windowMs: 60_000, now: () => time })
    for (let i = 0; i < 5; i++) expect(limiter.check('1.2.3.4').allowed).toBe(true)

    time = 10_000
    expect(limiter.check('1.2.3.4')).toEqual({ allowed: false, retryAfterSeconds: 50 })

    time = 60_000
    expect(limiter.check('1.2.3.4').allowed).toBe(true)
  })

  it('counts each visitor separately', () => {
    const limiter = createRateLimiter({ limit: 1, windowMs: 60_000, now: () => 0 })
    expect(limiter.check('a').allowed).toBe(true)
    expect(limiter.check('a').allowed).toBe(false)
    expect(limiter.check('b').allowed).toBe(true)
  })
})

describe('memory clean-up', () => {
  it('forgets visitors whose hour has passed once it tracks over 1000 of them', () => {
    let time = 0
    const limiter = createRateLimiter({ limit: 1, windowMs: 60_000, now: () => time })
    for (let i = 0; i < 1001; i++) limiter.check(`old-${i}`)
    time = 60_000
    limiter.check('new-visitor') // triggers the clean-up
    // An old visitor is allowed again (their window passed) and a fresh one still works.
    expect(limiter.check('old-1').allowed).toBe(true)
    expect(limiter.check('new-visitor').allowed).toBe(false)
  })
})
