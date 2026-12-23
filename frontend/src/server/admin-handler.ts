/**
 * The logic behind /api/admin/* (docs/admin.md): logging in and out, and reading,
 * marking and deleting contact messages. Like the contact handler, it only uses the
 * standard Request and Response, and the database and clock are passed in, so tests
 * can run it without Vercel.
 */
import {
  clearedCookie,
  COOKIE_NAME,
  createSession,
  MIN_PASSWORD_LENGTH,
  passwordMatches,
  readCookie,
  sessionCookie,
  sessionValid,
} from './admin-auth.js'
import type { MessageFilter, MessageStore } from './messages.js'

export type AdminCode =
  | 'OK'
  | 'LOGGED_IN'
  | 'LOGGED_OUT'
  | 'WRONG_PASSWORD'
  | 'TOO_MANY_TRIES'
  | 'NOT_LOGGED_IN'
  | 'NOT_FOUND'
  | 'BAD_REQUEST'
  | 'METHOD_NOT_ALLOWED'
  | 'NOT_CONFIGURED'
  | 'SERVER_ERROR'

const STATUS: Record<AdminCode, number> = {
  OK: 200,
  LOGGED_IN: 200,
  LOGGED_OUT: 200,
  WRONG_PASSWORD: 401,
  TOO_MANY_TRIES: 429,
  NOT_LOGGED_IN: 401,
  NOT_FOUND: 404,
  BAD_REQUEST: 400,
  METHOD_NOT_ALLOWED: 405,
  NOT_CONFIGURED: 503,
  SERVER_ERROR: 500,
}

/** Wrong passwords allowed in LOGIN_WINDOW_MS, from one address and from everyone together. */
export const LOGIN_LIMIT_PER_IP = 5
export const LOGIN_LIMIT_TOTAL = 50
export const LOGIN_WINDOW_MS = 15 * 60 * 1000

export type AdminDeps = {
  /** ADMIN_PASSWORD. Missing or shorter than MIN_PASSWORD_LENGTH switches the admin area off. */
  password: string | undefined
  /** Null when DATABASE_URL is missing. */
  store: MessageStore | null
  log: (entry: { code: AdminCode; detail?: string }) => void
  now?: () => Date
}

const FILTERS = new Set<MessageFilter>(['open', 'handled', 'all'])

export function createAdminHandler(deps: AdminDeps) {
  const now = deps.now ?? (() => new Date())

  const answer = (code: AdminCode, extra: Record<string, unknown> = {}, headers: Record<string, string> = {}, detail?: string) => {
    deps.log(detail ? { code, detail } : { code })
    return Response.json(
      { success: STATUS[code] < 400, code, ...extra },
      { status: STATUS[code], headers: { 'Cache-Control': 'no-store', ...headers } },
    )
  }

  /** Reads a small JSON object body, or null when it is not one. */
  async function jsonBody(request: Request): Promise<Record<string, unknown> | null> {
    if (!(request.headers.get('content-type') ?? '').toLowerCase().startsWith('application/json')) return null
    const raw = await request.text()
    if (raw.length > 2048) return null
    try {
      const value: unknown = JSON.parse(raw)
      return typeof value === 'object' && value !== null && !Array.isArray(value) ? (value as Record<string, unknown>) : null
    } catch {
      return null
    }
  }

  async function login(request: Request, password: string, store: MessageStore) {
    if (request.method !== 'POST') return answer('METHOD_NOT_ALLOWED', {}, { Allow: 'POST' })
    const body = await jsonBody(request)
    if (!body || typeof body.password !== 'string') return answer('BAD_REQUEST')

    // Vercel sets x-real-ip itself; visitors cannot fake it.
    const ip = request.headers.get('x-real-ip') ?? 'unknown'
    const time = now()
    const tries = await store.failedLogins(ip, new Date(time.getTime() - LOGIN_WINDOW_MS))
    if (tries.fromIp >= LOGIN_LIMIT_PER_IP || tries.total >= LOGIN_LIMIT_TOTAL) {
      return answer('TOO_MANY_TRIES', {}, { 'Retry-After': String(LOGIN_WINDOW_MS / 1000) })
    }

    if (!(await passwordMatches(body.password, password))) {
      await store.recordFailedLogin(ip, time)
      return answer('WRONG_PASSWORD')
    }
    return answer('LOGGED_IN', {}, { 'Set-Cookie': sessionCookie(await createSession(password, time)) })
  }

  async function messages(request: Request, store: MessageStore) {
    if (request.method === 'GET') {
      const asked = new URL(request.url).searchParams.get('filter') ?? 'open'
      const filter = FILTERS.has(asked as MessageFilter) ? (asked as MessageFilter) : 'open'
      const [list, counts] = await Promise.all([store.list(filter), store.counts()])
      return answer('OK', { filter, counts, messages: list })
    }

    if (request.method === 'PATCH' || request.method === 'DELETE') {
      const body = await jsonBody(request)
      const id = body?.id
      if (typeof id !== 'number' || !Number.isSafeInteger(id) || id < 1) return answer('BAD_REQUEST')

      if (request.method === 'DELETE') {
        return (await store.remove(id)) ? answer('OK') : answer('NOT_FOUND')
      }
      if (typeof body?.handled !== 'boolean') return answer('BAD_REQUEST')
      return (await store.setHandled(id, body.handled, now())) ? answer('OK') : answer('NOT_FOUND')
    }

    return answer('METHOD_NOT_ALLOWED', {}, { Allow: 'GET, PATCH, DELETE' })
  }

  return async function handle(request: Request): Promise<Response> {
    try {
      const path = new URL(request.url).pathname.replace(/\/+$/, '')
      const password = deps.password
      if (!password || password.length < MIN_PASSWORD_LENGTH || !deps.store) return answer('NOT_CONFIGURED')

      if (path === '/api/admin/logout') {
        if (request.method !== 'POST') return answer('METHOD_NOT_ALLOWED', {}, { Allow: 'POST' })
        return answer('LOGGED_OUT', {}, { 'Set-Cookie': clearedCookie() })
      }
      if (path === '/api/admin/login') return await login(request, password, deps.store)

      const cookie = readCookie(request.headers.get('cookie'), COOKIE_NAME)
      if (!(await sessionValid(cookie, password, now()))) return answer('NOT_LOGGED_IN')

      if (path === '/api/admin/messages') return await messages(request, deps.store)
      return answer('NOT_FOUND')
    } catch (error) {
      // Only the error's type goes in the log, never the request.
      return answer('SERVER_ERROR', {}, {}, error instanceof Error ? error.name : 'unknown')
    }
  }
}
