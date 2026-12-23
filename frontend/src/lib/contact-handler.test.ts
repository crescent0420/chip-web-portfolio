import { describe, expect, it, vi } from 'vitest'
import { buildEmail, buildReceipt, createContactHandler, oneLine, type ContactDeps, type LogEntry, type OutgoingEmail } from './contact-handler'
import { MAX_BODY_BYTES } from './contact-schema'
import { createRateLimiter } from './rate-limit'

const valid = {
  name: 'Aline Uwase',
  email: 'aline@example.com',
  phone: '+250 788 000 000',
  service: 'web-development',
  message: 'We need a website for our cooperative.',
}

function setup(overrides: Partial<ContactDeps> = {}) {
  const sent: OutgoingEmail[] = []
  const logs: LogEntry[] = []
  const deps: ContactDeps = {
    toEmail: 'team@example.com',
    fromEmail: 'CHIP Solutions website <onboarding@resend.dev>',
    sendEmail: async (email) => {
      sent.push(email)
      return { ok: true }
    },
    limiter: createRateLimiter({ limit: 5, windowMs: 3_600_000 }),
    log: (entry) => logs.push(entry),
    now: () => new Date('2026-12-23T10:00:00Z'),
    ...overrides,
  }
  return { handle: createContactHandler(deps), sent, logs }
}

function post(body: unknown, headers: Record<string, string> = {}) {
  return new Request('https://site.test/api/contact', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-real-ip': '1.2.3.4', ...headers },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  })
}

async function read(response: Response) {
  return { status: response.status, body: await response.json() }
}

describe('POST /api/contact', () => {
  it('sends the email and answers 200 SENT', async () => {
    const { handle, sent, logs } = setup()
    const { status, body } = await read(await handle(post(valid)))

    expect(status).toBe(200)
    expect(body).toEqual({ success: true, code: 'SENT', message: 'Thanks! We’ll reply within two working days.' })
    expect(sent).toHaveLength(1)
    expect(sent[0]).toMatchObject({
      to: 'team@example.com',
      replyTo: 'aline@example.com',
      subject: 'New enquiry: Web development from Aline Uwase',
    })
    expect(logs).toEqual([{ code: 'SENT' }])
  })

  it('never caches answers', async () => {
    const { handle } = setup()
    expect((await handle(post(valid))).headers.get('cache-control')).toBe('no-store')
  })

  it('refuses other methods with 405 and an Allow header', async () => {
    const { handle } = setup()
    const response = await handle(new Request('https://site.test/api/contact'))
    expect(response.status).toBe(405)
    expect(response.headers.get('allow')).toBe('POST')
    expect((await response.json()).code).toBe('METHOD_NOT_ALLOWED')
  })

  it('refuses a body that is not JSON with 415', async () => {
    const { handle } = setup()
    const { status, body } = await read(await handle(post(valid, { 'content-type': 'text/plain' })))
    expect(status).toBe(415)
    expect(body.code).toBe('UNSUPPORTED_MEDIA_TYPE')
  })

  it('accepts a charset after the JSON type', async () => {
    const { handle } = setup()
    const response = await handle(post(valid, { 'content-type': 'application/json; charset=utf-8' }))
    expect(response.status).toBe(200)
  })

  it.each(['{"name":', '[]', 'null', '"text"'])('answers 400 INVALID_JSON for %s', async (raw) => {
    const { handle } = setup()
    const { status, body } = await read(await handle(post(raw)))
    expect(status).toBe(400)
    expect(body.code).toBe('INVALID_JSON')
  })

  it('answers 400 VALIDATION_ERROR with one message per field', async () => {
    const { handle, sent } = setup()
    const { status, body } = await read(await handle(post({ ...valid, email: 'nope', message: 'hi' })))
    expect(status).toBe(400)
    expect(body).toEqual({
      success: false,
      code: 'VALIDATION_ERROR',
      message: 'Please check the highlighted fields.',
      errors: { email: 'Enter a valid email address.', message: 'Tell us a little more (at least 10 characters).' },
    })
    expect(sent).toHaveLength(0)
  })

  it('refuses a body over 16 KB with 413, even without a length header', async () => {
    const { handle, sent } = setup()
    const big = JSON.stringify({ ...valid, message: 'x'.repeat(MAX_BODY_BYTES) })
    const { status, body } = await read(await handle(post(big)))
    expect(status).toBe(413)
    expect(body.code).toBe('PAYLOAD_TOO_LARGE')
    expect(sent).toHaveLength(0)
  })

  it('refuses early when the declared length is too big', async () => {
    const { handle } = setup()
    const response = await handle(post(valid, { 'content-length': String(MAX_BODY_BYTES + 1) }))
    expect(response.status).toBe(413)
  })

  it('pretends to succeed for bots that fill the honeypot, and sends nothing', async () => {
    const { handle, sent, logs } = setup()
    const { status, body } = await read(await handle(post({ ...valid, website: 'http://spam.test' })))
    expect(status).toBe(200)
    expect(body.code).toBe('SENT')
    expect(sent).toHaveLength(0)
    expect(logs).toEqual([{ code: 'SENT', detail: 'honeypot' }])
  })

  it('allows 5 messages an hour per IP, then answers 429 with Retry-After', async () => {
    const { handle, sent } = setup()
    for (let i = 0; i < 5; i++) expect((await handle(post(valid))).status).toBe(200)

    const response = await handle(post(valid))
    expect(response.status).toBe(429)
    expect(Number(response.headers.get('retry-after'))).toBeGreaterThan(0)
    expect((await response.json()).code).toBe('RATE_LIMITED')
    expect(sent).toHaveLength(5)

    // Another visitor is not affected.
    expect((await handle(post(valid, { 'x-real-ip': '5.6.7.8' }))).status).toBe(200)
  })

  it('answers 503 NOT_CONFIGURED without an API key or team inbox', async () => {
    for (const overrides of [{ sendEmail: null }, { toEmail: undefined }]) {
      const { handle } = setup(overrides)
      const { status, body } = await read(await handle(post(valid)))
      expect(status).toBe(503)
      expect(body.code).toBe('NOT_CONFIGURED')
    }
  })

  it('answers 502 EMAIL_FAILED when Resend refuses, and logs only the error name', async () => {
    const { handle, logs } = setup({ sendEmail: async () => ({ ok: false, errorName: 'validation_error' }) })
    const { status, body } = await read(await handle(post(valid)))
    expect(status).toBe(502)
    expect(body.code).toBe('EMAIL_FAILED')
    expect(logs).toEqual([{ code: 'EMAIL_FAILED', detail: 'validation_error' }])
  })

  it('answers 500 SERVER_ERROR when something unexpected breaks', async () => {
    const { handle, logs } = setup({
      sendEmail: async () => {
        throw new TypeError('network down')
      },
    })
    const { status, body } = await read(await handle(post(valid)))
    expect(status).toBe(500)
    expect(body.code).toBe('SERVER_ERROR')
    expect(logs).toEqual([{ code: 'SERVER_ERROR', detail: 'TypeError' }])
  })

  it('never writes the visitor’s details to the log', async () => {
    const log = vi.fn()
    const { handle } = setup({ log, sendEmail: async () => ({ ok: false, errorName: 'x' }) })
    await handle(post(valid))
    await handle(post({ ...valid, email: 'bad' }))
    const written = JSON.stringify(log.mock.calls)
    for (const secret of [valid.name, valid.email, valid.phone, valid.message, 'bad']) {
      expect(written).not.toContain(secret)
    }
  })
})

describe('saving for the admin inbox', () => {
  const failingEmail: ContactDeps['sendEmail'] = async () => ({ ok: false, errorName: 'validation_error' })

  it('saves the checked message with the time it arrived, and still emails it', async () => {
    const saved: unknown[] = []
    const { handle, sent, logs } = setup({ saveMessage: async (data, at) => void saved.push({ data, at }) })
    expect((await handle(post(valid))).status).toBe(200)
    expect(saved).toEqual([{ data: { ...valid, website: '' }, at: new Date('2026-12-23T10:00:00Z') }])
    expect(sent).toHaveLength(1)
    expect(logs).toEqual([{ code: 'SENT' }])
  })

  it('works with only the database (no email settings)', async () => {
    const { handle } = setup({ sendEmail: null, toEmail: undefined, saveMessage: async () => {} })
    expect((await read(await handle(post(valid)))).body.code).toBe('SENT')
  })

  it('shows success when the email fails but the message was saved', async () => {
    const { handle, logs } = setup({ sendEmail: failingEmail, saveMessage: async () => {} })
    expect((await read(await handle(post(valid)))).body.code).toBe('SENT')
    expect(logs).toEqual([{ code: 'SENT', detail: 'email_failed:validation_error' }])
  })

  it('shows success when saving fails but the email went out', async () => {
    const { handle, sent, logs } = setup({ saveMessage: () => Promise.reject(new TypeError('db down')) })
    expect((await read(await handle(post(valid)))).body.code).toBe('SENT')
    expect(sent).toHaveLength(1)
    expect(logs).toEqual([{ code: 'SENT', detail: 'save_failed:TypeError' }])
  })

  it('shows an error when both fail', async () => {
    const { handle, logs } = setup({ sendEmail: failingEmail, saveMessage: () => Promise.reject('down') })
    expect((await read(await handle(post(valid)))).status).toBe(502)
    expect(logs).toEqual([{ code: 'EMAIL_FAILED', detail: 'validation_error save_failed:unknown' }])
  })

  it('shows an error when saving fails and email is not set up', async () => {
    const { handle } = setup({ sendEmail: null, saveMessage: () => Promise.reject(new Error('down')) })
    expect((await handle(post(valid))).status).toBe(500)
  })

  it('does not save what the honeypot caught', async () => {
    let saves = 0
    const { handle } = setup({ saveMessage: async () => void saves++ })
    await handle(post({ ...valid, website: 'spam.example' }))
    expect(saves).toBe(0)
  })
})

describe('visitor receipt', () => {
  it('sends no receipt unless it is turned on', async () => {
    const { handle, sent } = setup()
    await handle(post(valid))
    expect(sent.map((e) => e.to)).toEqual(['team@example.com'])
  })

  it('sends the team email first, then the receipt to the visitor', async () => {
    const { handle, sent } = setup({ sendReceipt: true, fromEmail: 'CHIP Solutions <hello@chip.test>' })
    const response = await handle(post(valid))
    expect(response.status).toBe(200)
    expect(sent.map((e) => e.to)).toEqual(['team@example.com', 'aline@example.com'])
    expect(sent[1].replyTo).toBe('team@example.com')
  })

  it('repeats nothing the visitor typed', () => {
    const email = buildReceipt('aline@example.com', { fromEmail: 'f', teamEmail: 't' })
    expect(email.text).not.toContain('Aline')
    expect(email.text).not.toContain(valid.message)
    expect(email.subject).not.toContain('Aline')
  })

  it('still answers SENT when only the receipt fails, and logs why', async () => {
    let calls = 0
    const { handle, logs } = setup({
      sendReceipt: true,
      sendEmail: async () => (++calls === 1 ? { ok: true } : { ok: false, errorName: 'validation_error' }),
    })
    const response = await handle(post(valid))
    expect(response.status).toBe(200)
    expect(logs).toEqual([{ code: 'SENT', detail: 'receipt_failed:validation_error' }])
  })

  it('still answers SENT when the receipt throws', async () => {
    let calls = 0
    const { handle, logs } = setup({
      sendReceipt: true,
      sendEmail: async () => {
        if (++calls === 1) return { ok: true }
        throw new TypeError('network down')
      },
    })
    expect((await handle(post(valid))).status).toBe(200)
    expect(logs).toEqual([{ code: 'SENT', detail: 'receipt_failed:TypeError' }])
  })

  it('sends no receipt when the team email failed', async () => {
    const to: string[] = []
    const { handle } = setup({
      sendReceipt: true,
      sendEmail: async (email) => {
        to.push(email.to)
        return { ok: false, errorName: 'rate_limit_exceeded' }
      },
    })
    expect((await handle(post(valid))).status).toBe(502)
    expect(to).toEqual(['team@example.com'])
  })
})

describe('buildEmail', () => {
  const data = { ...valid, website: '' }

  it('writes a plain-text email with Kigali time', () => {
    const email = buildEmail(data, { fromEmail: 'from@test', to: 'team@test', sentAt: new Date('2026-12-23T10:00:00Z') })
    expect(email.text).toContain('Name:    Aline Uwase')
    expect(email.text).toContain('Service: Web development')
    expect(email.text).toContain('12:00 (Kigali time)')
    expect(email.text).toContain(valid.message)
  })

  it('says "not given" for a missing phone and "General" for no service', () => {
    const email = buildEmail({ ...data, phone: '', service: '' }, { fromEmail: 'f', to: 't', sentAt: new Date() })
    expect(email.text).toContain('Phone:   (not given)')
    expect(email.subject).toBe('New enquiry: General from Aline Uwase')
  })
})

describe('oneLine', () => {
  it('removes line breaks so no email header can be added', () => {
    expect(oneLine('Hi\r\nBcc: evil@test')).toBe('Hi Bcc: evil@test')
  })

  it('cuts long text', () => {
    const line = oneLine('x'.repeat(300))
    expect(line).toHaveLength(150)
    expect(line.endsWith('…')).toBe(true)
  })
})
