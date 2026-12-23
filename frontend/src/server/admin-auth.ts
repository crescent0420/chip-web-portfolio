/**
 * The admin login: one shared password (ADMIN_PASSWORD) and a signed cookie.
 *
 * After a right password the server gives the browser a cookie holding an expiry time
 * and a signature (HMAC-SHA256). Only someone who knows the password can make a valid
 * signature, so the cookie cannot be forged, and changing the password logs everyone out.
 * Uses the Web Crypto API that Node.js and browsers share, so no extra library.
 */

export const COOKIE_NAME = 'chip_admin'
/** How long a login lasts. */
export const SESSION_HOURS = 12
/** Shorter passwords switch the admin area off: they are too easy to guess. */
export const MIN_PASSWORD_LENGTH = 12

const encoder = new TextEncoder()

async function keyFor(password: string) {
  // A fixed label keeps this key apart from any other use of the same password.
  const raw = await crypto.subtle.digest('SHA-256', encoder.encode(`chip-admin-session:${password}`))
  return crypto.subtle.importKey('raw', raw, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify'])
}

function toBase64Url(bytes: ArrayBuffer) {
  return Buffer.from(bytes).toString('base64url')
}

/**
 * True when `given` is the password. It compares signatures with crypto.subtle.verify,
 * which takes the same time however many characters match, so timing gives nothing away.
 */
export async function passwordMatches(given: string, password: string) {
  const key = await keyFor(password)
  const tried = await crypto.subtle.sign('HMAC', key, encoder.encode(`password:${given}`))
  return crypto.subtle.verify('HMAC', key, tried, encoder.encode(`password:${password}`))
}

/** A cookie value that is valid until `now` + SESSION_HOURS. */
export async function createSession(password: string, now: Date) {
  const expires = now.getTime() + SESSION_HOURS * 60 * 60 * 1000
  const signature = await crypto.subtle.sign('HMAC', await keyFor(password), encoder.encode(`session:${expires}`))
  return `${expires}.${toBase64Url(signature)}`
}

/** True when the cookie value was made by createSession with this password and has not expired. */
export async function sessionValid(value: string | undefined, password: string, now: Date) {
  if (!value) return false
  const match = /^(\d{1,15})\.([A-Za-z0-9_-]{43})$/.exec(value)
  if (!match) return false
  const expires = Number(match[1])
  if (expires <= now.getTime()) return false
  const signature = Buffer.from(match[2], 'base64url')
  return crypto.subtle.verify('HMAC', await keyFor(password), signature, encoder.encode(`session:${expires}`))
}

/** Reads one cookie from a Cookie header. */
export function readCookie(header: string | null, name: string) {
  if (!header) return undefined
  for (const part of header.split(';')) {
    const [key, ...rest] = part.trim().split('=')
    if (key === name) return rest.join('=')
  }
  return undefined
}

/**
 * The Set-Cookie header. HttpOnly: page scripts cannot read it. Secure: HTTPS only.
 * SameSite=Strict: other sites cannot make the browser send it. Path: only /api/admin gets it.
 */
export function sessionCookie(value: string, maxAgeSeconds = SESSION_HOURS * 60 * 60) {
  return `${COOKIE_NAME}=${value}; Path=/api/admin; Max-Age=${maxAgeSeconds}; HttpOnly; Secure; SameSite=Strict`
}

export function clearedCookie() {
  return sessionCookie('', 0)
}
