import { describe, expect, it } from 'vitest'
import { clearedCookie, createSession, passwordMatches, readCookie, sessionCookie, sessionValid, SESSION_HOURS } from './admin-auth'

const password = 'a long test password'
const now = new Date('2026-12-23T10:00:00Z')
const hours = (h: number) => new Date(now.getTime() + h * 60 * 60 * 1000)

describe('admin password', () => {
  it('accepts only the exact password', async () => {
    expect(await passwordMatches(password, password)).toBe(true)
    expect(await passwordMatches('a long test passwor', password)).toBe(false)
    expect(await passwordMatches(`${password} `, password)).toBe(false)
    expect(await passwordMatches('', password)).toBe(false)
  })
})

describe('admin session cookie', () => {
  it('is valid until it expires', async () => {
    const value = await createSession(password, now)
    expect(await sessionValid(value, password, now)).toBe(true)
    expect(await sessionValid(value, password, hours(SESSION_HOURS - 0.01))).toBe(true)
    expect(await sessionValid(value, password, hours(SESSION_HOURS))).toBe(false)
  })

  it('stops working when the password changes', async () => {
    const value = await createSession(password, now)
    expect(await sessionValid(value, 'another long password', now)).toBe(false)
  })

  it('cannot be forged or stretched', async () => {
    const value = await createSession(password, now)
    const [expires, signature] = value.split('.')
    expect(await sessionValid(`${Number(expires) + 1000}.${signature}`, password, now)).toBe(false)
    expect(await sessionValid(`${expires}.${'A'.repeat(43)}`, password, now)).toBe(false)
    expect(await sessionValid('', password, now)).toBe(false)
    expect(await sessionValid(undefined, password, now)).toBe(false)
    expect(await sessionValid('nonsense', password, now)).toBe(false)
  })

  it('reads the cookie from the header', () => {
    expect(readCookie('a=1; chip_admin=abc.def; b=2', 'chip_admin')).toBe('abc.def')
    expect(readCookie('a=1', 'chip_admin')).toBeUndefined()
    expect(readCookie(null, 'chip_admin')).toBeUndefined()
  })

  it('is locked down: HttpOnly, Secure, SameSite=Strict, only for /api/admin', () => {
    expect(sessionCookie('v')).toBe('chip_admin=v; Path=/api/admin; Max-Age=43200; HttpOnly; Secure; SameSite=Strict')
    expect(clearedCookie()).toContain('Max-Age=0')
  })
})
