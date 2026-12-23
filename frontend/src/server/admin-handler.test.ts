import { describe, expect, it } from 'vitest'
import { createAdminHandler, LOGIN_LIMIT_PER_IP, LOGIN_LIMIT_TOTAL, type AdminDeps } from './admin-handler'
import { createSession } from './admin-auth'
import { memoryStore } from './memory-store'
import type { StoredMessage } from './messages'

const password = 'a long test password'
const now = new Date('2026-12-23T10:00:00Z')

function setup(overrides: Partial<AdminDeps> = {}) {
  const store = memoryStore()
  const logs: { code: string; detail?: string }[] = []
  const handle = createAdminHandler({ password, store, log: (e) => logs.push(e), now: () => now, ...overrides })
  return { handle, store, logs }
}

const base = 'https://site.test/api/admin'

function req(path: string, init: { method?: string; body?: unknown; cookie?: string; ip?: string; type?: string } = {}) {
  const headers: Record<string, string> = { 'x-real-ip': init.ip ?? '1.2.3.4' }
  if (init.body !== undefined) headers['content-type'] = init.type ?? 'application/json'
  if (init.cookie) headers.cookie = init.cookie
  return new Request(base + path, {
    method: init.method ?? 'GET',
    headers,
    body: init.body === undefined ? undefined : typeof init.body === 'string' ? init.body : JSON.stringify(init.body),
  })
}

async function loggedIn() {
  return `chip_admin=${await createSession(password, now)}`
}

const sample = { name: 'Aline Uwase', email: 'aline@example.com', phone: '', service: '', message: 'We need a website.', website: '' }

describe('/api/admin/login', () => {
  it('logs in with the right password and sets a locked-down cookie', async () => {
    const { handle } = setup()
    const response = await handle(req('/login', { method: 'POST', body: { password } }))
    expect(response.status).toBe(200)
    expect(await response.json()).toEqual({ success: true, code: 'LOGGED_IN' })
    const cookie = response.headers.get('set-cookie') ?? ''
    expect(cookie).toMatch(/^chip_admin=\d+\.[\w-]{43}; Path=\/api\/admin; Max-Age=43200; HttpOnly; Secure; SameSite=Strict$/)
    expect(response.headers.get('cache-control')).toBe('no-store')
  })

  it('refuses a wrong password and counts it', async () => {
    const { handle, store } = setup()
    const response = await handle(req('/login', { method: 'POST', body: { password: 'guess' } }))
    expect(response.status).toBe(401)
    expect((await response.json()).code).toBe('WRONG_PASSWORD')
    expect(response.headers.get('set-cookie')).toBeNull()
    expect(store.failures).toHaveLength(1)
  })

  it(`stops one address after ${LOGIN_LIMIT_PER_IP} wrong passwords, even for the right one`, async () => {
    const { handle } = setup()
    for (let i = 0; i < LOGIN_LIMIT_PER_IP; i++) await handle(req('/login', { method: 'POST', body: { password: 'guess' } }))
    const blocked = await handle(req('/login', { method: 'POST', body: { password } }))
    expect(blocked.status).toBe(429)
    expect(blocked.headers.get('retry-after')).toBe('900')
    // Another address can still log in.
    expect((await handle(req('/login', { method: 'POST', body: { password }, ip: '5.6.7.8' }))).status).toBe(200)
  })

  it(`stops everyone after ${LOGIN_LIMIT_TOTAL} wrong passwords from many addresses`, async () => {
    const { handle } = setup()
    for (let i = 0; i < LOGIN_LIMIT_TOTAL; i++) await handle(req('/login', { method: 'POST', body: { password: 'guess' }, ip: `10.0.0.${i}` }))
    expect((await handle(req('/login', { method: 'POST', body: { password }, ip: '9.9.9.9' }))).status).toBe(429)
  })

  it('forgets wrong passwords after 15 minutes', async () => {
    let time = now
    const { handle } = setup({ now: () => time })
    for (let i = 0; i < LOGIN_LIMIT_PER_IP; i++) await handle(req('/login', { method: 'POST', body: { password: 'guess' } }))
    time = new Date(now.getTime() + 15 * 60 * 1000 + 1)
    expect((await handle(req('/login', { method: 'POST', body: { password } }))).status).toBe(200)
  })

  it('needs a POST with a JSON password', async () => {
    const { handle } = setup()
    expect((await handle(req('/login'))).status).toBe(405)
    expect((await handle(req('/login', { method: 'POST', body: 'password=x', type: 'application/x-www-form-urlencoded' }))).status).toBe(400)
    expect((await handle(req('/login', { method: 'POST', body: '{nope' }))).status).toBe(400)
    expect((await handle(req('/login', { method: 'POST', body: [password] }))).status).toBe(400)
    expect((await handle(req('/login', { method: 'POST', body: { password: 123 } }))).status).toBe(400)
    expect((await handle(req('/login', { method: 'POST', body: { password: 'x'.repeat(3000) } }))).status).toBe(400)
  })
})

describe('/api/admin/logout', () => {
  it('clears the cookie', async () => {
    const { handle } = setup()
    const response = await handle(req('/logout', { method: 'POST' }))
    expect(response.status).toBe(200)
    expect(response.headers.get('set-cookie')).toContain('Max-Age=0')
    expect((await handle(req('/logout'))).status).toBe(405)
  })
})

describe('/api/admin/messages', () => {
  it('needs a login', async () => {
    const { handle } = setup()
    const response = await handle(req('/messages'))
    expect(response.status).toBe(401)
    expect((await response.json()).code).toBe('NOT_LOGGED_IN')
    expect((await handle(req('/messages', { cookie: 'chip_admin=123.abc' }))).status).toBe(401)
  })

  it('lists open messages first by default, with the counts', async () => {
    const { handle, store } = setup()
    await store.save(sample, now)
    await store.save({ ...sample, name: 'Eric' }, now)
    await store.setHandled(1, true, now)

    const body = await (await handle(req('/messages', { cookie: await loggedIn() }))).json()
    expect(body.filter).toBe('open')
    expect(body.counts).toEqual({ open: 1, handled: 1 })
    expect(body.messages.map((m: StoredMessage) => m.name)).toEqual(['Eric'])

    const all = await (await handle(req('/messages?filter=all', { cookie: await loggedIn() }))).json()
    expect(all.messages).toHaveLength(2)
    const odd = await (await handle(req('/messages?filter=everything', { cookie: await loggedIn() }))).json()
    expect(odd.filter).toBe('open')
  })

  it('marks a message handled and back', async () => {
    const { handle, store } = setup()
    await store.save(sample, now)
    const cookie = await loggedIn()
    expect((await handle(req('/messages', { method: 'PATCH', body: { id: 1, handled: true }, cookie }))).status).toBe(200)
    expect(store.messages[0].handledAt).toBe(now.toISOString())
    expect((await handle(req('/messages', { method: 'PATCH', body: { id: 1, handled: false }, cookie }))).status).toBe(200)
    expect(store.messages[0].handledAt).toBeNull()
    expect((await handle(req('/messages', { method: 'PATCH', body: { id: 99, handled: true }, cookie }))).status).toBe(404)
    expect((await handle(req('/messages', { method: 'PATCH', body: { id: 1 }, cookie }))).status).toBe(400)
    expect((await handle(req('/messages', { method: 'PATCH', body: { id: '1', handled: true }, cookie }))).status).toBe(400)
    expect((await handle(req('/messages', { method: 'PATCH', body: { id: 0, handled: true }, cookie }))).status).toBe(400)
  })

  it('deletes a message', async () => {
    const { handle, store } = setup()
    await store.save(sample, now)
    const cookie = await loggedIn()
    expect((await handle(req('/messages', { method: 'DELETE', body: { id: 1 }, cookie }))).status).toBe(200)
    expect(store.messages).toHaveLength(0)
    expect((await handle(req('/messages', { method: 'DELETE', body: { id: 1 }, cookie }))).status).toBe(404)
  })

  it('refuses other methods and unknown addresses', async () => {
    const { handle } = setup()
    const cookie = await loggedIn()
    const put = await handle(req('/messages', { method: 'PUT', body: {}, cookie }))
    expect(put.status).toBe(405)
    expect(put.headers.get('allow')).toBe('GET, PATCH, DELETE')
    expect((await handle(req('/other', { cookie }))).status).toBe(404)
  })
})

describe('settings and errors', () => {
  it('is switched off without a long enough password or a database', async () => {
    for (const overrides of [{ password: undefined }, { password: 'short' }, { store: null }]) {
      const { handle } = setup(overrides)
      const response = await handle(req('/login', { method: 'POST', body: { password } }))
      expect(response.status).toBe(503)
      expect((await response.json()).code).toBe('NOT_CONFIGURED')
    }
  })

  it('answers 500 and logs only the error type when the database fails', async () => {
    const store = memoryStore()
    store.list = async () => {
      throw new TypeError('connection refused to secret-host')
    }
    const { handle, logs } = setup({ store })
    const response = await handle(req('/messages', { cookie: await loggedIn() }))
    expect(response.status).toBe(500)
    expect(logs.at(-1)).toEqual({ code: 'SERVER_ERROR', detail: 'TypeError' })
  })

  it('logs "unknown" for a thrown value that is not an Error', async () => {
    const store = memoryStore()
    store.counts = () => Promise.reject('nope')
    const { handle, logs } = setup({ store })
    await handle(req('/messages', { cookie: await loggedIn() }))
    expect(logs.at(-1)).toEqual({ code: 'SERVER_ERROR', detail: 'unknown' })
  })
})
