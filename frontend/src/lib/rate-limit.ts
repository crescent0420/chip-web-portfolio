/**
 * Counts requests per key (the visitor's IP) inside a sliding time window.
 *
 * The counts live in the function's memory. Vercel can run several copies of the
 * function and each has its own memory, so this slows down abuse but is not a hard
 * limit (docs/api.md section 6).
 */
export type RateLimitResult = { allowed: true } | { allowed: false; retryAfterSeconds: number }

export type RateLimiter = { check(key: string): RateLimitResult }

export function createRateLimiter(options: {
  limit: number
  windowMs: number
  now?: () => number
}): RateLimiter {
  const { limit, windowMs, now = Date.now } = options
  const hits = new Map<string, number[]>()

  return {
    check(key) {
      const time = now()
      const recent = (hits.get(key) ?? []).filter((t) => time - t < windowMs)

      if (recent.length >= limit) {
        hits.set(key, recent)
        const retryAfterMs = recent[0] + windowMs - time
        return { allowed: false, retryAfterSeconds: Math.max(1, Math.ceil(retryAfterMs / 1000)) }
      }

      recent.push(time)
      hits.set(key, recent)

      // Forget visitors whose window has passed, so memory does not grow forever.
      if (hits.size > 1000) {
        for (const [k, times] of hits) {
          if (times.every((t) => time - t >= windowMs)) hits.delete(k)
        }
      }
      return { allowed: true }
    },
  }
}
