/**
 * The logic behind POST /api/contact (docs/api.md). It only uses the standard
 * Request and Response objects, and everything from outside (settings, the email
 * sender, the clock, the log) is passed in, so tests can run it without Vercel or Resend.
 */
import { contactSchema, fieldErrors, MAX_BODY_BYTES, serviceLabel, type ContactData } from './contact-schema.js'
import type { RateLimiter } from './rate-limit.js'

export type ResponseCode =
  | 'SENT'
  | 'INVALID_JSON'
  | 'VALIDATION_ERROR'
  | 'METHOD_NOT_ALLOWED'
  | 'PAYLOAD_TOO_LARGE'
  | 'UNSUPPORTED_MEDIA_TYPE'
  | 'RATE_LIMITED'
  | 'EMAIL_FAILED'
  | 'NOT_CONFIGURED'
  | 'SERVER_ERROR'

/** The JSON shape of every answer. */
export type ContactResponse = {
  success: boolean
  code: ResponseCode
  message: string
  errors?: Record<string, string>
}

export type OutgoingEmail = { from: string; to: string; replyTo: string; subject: string; text: string }

/** Sends one email. Returns the provider's error name on failure (never the message text). */
export type SendEmail = (email: OutgoingEmail) => Promise<{ ok: true } | { ok: false; errorName: string }>

/** A log entry. On purpose it has no field for the visitor's details. */
export type LogEntry = { code: ResponseCode; detail?: string }

export type ContactDeps = {
  /** Team inbox (CONTACT_TO_EMAIL). */
  toEmail: string | undefined
  /** Sender (CONTACT_FROM_EMAIL, or Resend's test sender). */
  fromEmail: string
  /** Null when RESEND_API_KEY is missing. */
  sendEmail: SendEmail | null
  limiter: RateLimiter
  /**
   * Also email the visitor a short "we got your message" note. Only turn this on with a
   * sender on the team's own verified domain: Resend's test sender can only write to
   * the Resend account's own inbox.
   */
  sendReceipt?: boolean
  /**
   * Keeps the message for the admin inbox (/admin). Null or missing when DATABASE_URL
   * is not set. With both email and saving on, the visitor sees success when either works.
   */
  saveMessage?: ((data: ContactData, receivedAt: Date) => Promise<void>) | null
  log: (entry: LogEntry) => void
  now?: () => Date
}

export const DEFAULT_FROM_EMAIL = 'CHIP Solutions website <onboarding@resend.dev>'

const MESSAGES: Record<ResponseCode, string> = {
  SENT: 'Thanks! We’ll reply within two working days.',
  INVALID_JSON: 'Something went wrong with the form. Please try again.',
  VALIDATION_ERROR: 'Please check the highlighted fields.',
  METHOD_NOT_ALLOWED: 'Use POST to send a message.',
  PAYLOAD_TOO_LARGE: 'Your message is too long.',
  UNSUPPORTED_MEDIA_TYPE: 'Send the form as JSON.',
  RATE_LIMITED: 'Too many messages from your network. Please try again later.',
  EMAIL_FAILED: 'We couldn’t send your message right now.',
  NOT_CONFIGURED: 'The contact form isn’t available right now.',
  SERVER_ERROR: 'Something went wrong on our side.',
}

const STATUS: Record<ResponseCode, number> = {
  SENT: 200,
  INVALID_JSON: 400,
  VALIDATION_ERROR: 400,
  METHOD_NOT_ALLOWED: 405,
  PAYLOAD_TOO_LARGE: 413,
  UNSUPPORTED_MEDIA_TYPE: 415,
  RATE_LIMITED: 429,
  EMAIL_FAILED: 502,
  NOT_CONFIGURED: 503,
  SERVER_ERROR: 500,
}

function reply(code: ResponseCode, extra: { errors?: Record<string, string>; headers?: Record<string, string> } = {}) {
  const body: ContactResponse = { success: code === 'SENT', code, message: MESSAGES[code] }
  if (extra.errors) body.errors = extra.errors
  return Response.json(body, {
    status: STATUS[code],
    headers: { 'Cache-Control': 'no-store', ...extra.headers },
  })
}

/** Removes line breaks and cuts to one reasonable line, so nobody can add email headers. */
export function oneLine(text: string, max = 150): string {
  const flat = text.replace(/[\r\n\t]+/g, ' ').replace(/\s{2,}/g, ' ').trim()
  return flat.length > max ? `${flat.slice(0, max - 1)}…` : flat
}

export function buildEmail(data: ContactData, deps: Pick<ContactDeps, 'fromEmail'> & { to: string; sentAt: Date }): OutgoingEmail {
  const service = serviceLabel(data.service)
  const when = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Africa/Kigali',
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(deps.sentAt)

  const text = [
    'New message from the CHIP Solutions website',
    '',
    `Name:    ${data.name}`,
    `Email:   ${data.email}`,
    `Phone:   ${data.phone || '(not given)'}`,
    `Service: ${service}`,
    `Sent:    ${when} (Kigali time)`,
    '',
    'Message:',
    data.message,
    '',
    '—',
    'Press Reply to answer this person directly.',
  ].join('\n')

  return {
    from: deps.fromEmail,
    to: deps.to,
    replyTo: data.email,
    subject: oneLine(`New enquiry: ${service} from ${data.name}`),
    text,
  }
}

/**
 * The visitor's "we got your message" note. On purpose it repeats nothing the visitor
 * typed (not even the name): anyone can enter someone else's address in the form, and
 * this way our sender can never be used to deliver a stranger's text to them.
 */
export function buildReceipt(visitorEmail: string, deps: Pick<ContactDeps, 'fromEmail'> & { teamEmail: string }): OutgoingEmail {
  const text = [
    'Hello,',
    '',
    'Thank you for contacting CHIP Solutions. We received your message and will reply within two working days.',
    '',
    'If you did not send a message on chip-solutions.vercel.app, you can ignore this email.',
    '',
    '—',
    'CHIP Solutions, Kigali',
    'https://chip-solutions.vercel.app',
  ].join('\n')

  return {
    from: deps.fromEmail,
    to: visitorEmail,
    replyTo: deps.teamEmail,
    subject: 'We received your message: CHIP Solutions',
    text,
  }
}

export function createContactHandler(deps: ContactDeps) {
  const now = deps.now ?? (() => new Date())

  const finish = (code: ResponseCode, extra?: Parameters<typeof reply>[1], detail?: string) => {
    deps.log(detail ? { code, detail } : { code })
    return reply(code, extra)
  }

  return async function handle(request: Request): Promise<Response> {
    try {
      if (request.method !== 'POST') {
        return finish('METHOD_NOT_ALLOWED', { headers: { Allow: 'POST' } })
      }

      const contentType = (request.headers.get('content-type') ?? '').toLowerCase()
      if (!contentType.startsWith('application/json')) return finish('UNSUPPORTED_MEDIA_TYPE')

      const declaredLength = Number(request.headers.get('content-length') ?? 0)
      if (declaredLength > MAX_BODY_BYTES) return finish('PAYLOAD_TOO_LARGE')
      const raw = await request.text()
      if (new TextEncoder().encode(raw).byteLength > MAX_BODY_BYTES) return finish('PAYLOAD_TOO_LARGE')

      let json: unknown
      try {
        json = JSON.parse(raw)
      } catch {
        return finish('INVALID_JSON')
      }
      if (typeof json !== 'object' || json === null || Array.isArray(json)) return finish('INVALID_JSON')

      const parsed = contactSchema.safeParse(json)
      if (!parsed.success) return finish('VALIDATION_ERROR', { errors: fieldErrors(parsed.error) })
      const data = parsed.data

      // A filled honeypot means a bot: answer as if it worked, send nothing.
      if (data.website.trim() !== '') return finish('SENT', undefined, 'honeypot')

      // Vercel sets x-real-ip itself; visitors cannot fake it.
      const ip = request.headers.get('x-real-ip') ?? 'unknown'
      const limit = deps.limiter.check(ip)
      if (!limit.allowed) {
        return finish('RATE_LIMITED', { headers: { 'Retry-After': String(limit.retryAfterSeconds) } })
      }

      const canEmail = Boolean(deps.sendEmail && deps.toEmail)
      if (!canEmail && !deps.saveMessage) return finish('NOT_CONFIGURED')
      const receivedAt = now()
      const problems: string[] = []

      let saved = false
      if (deps.saveMessage) {
        try {
          await deps.saveMessage(data, receivedAt)
          saved = true
        } catch (error) {
          problems.push(`save_failed:${error instanceof Error ? error.name : 'unknown'}`)
        }
      }
      const done = () => finish('SENT', undefined, problems.join(' ') || undefined)

      if (!deps.sendEmail || !deps.toEmail) {
        return saved ? done() : finish('SERVER_ERROR', undefined, problems.join(' '))
      }

      const result = await deps.sendEmail(buildEmail(data, { fromEmail: deps.fromEmail, to: deps.toEmail, sentAt: receivedAt }))
      if (!result.ok) {
        // Saved for the inbox means the team still gets it, so the visitor sees success.
        if (!saved) return finish('EMAIL_FAILED', undefined, [result.errorName, ...problems].join(' '))
        problems.push(`email_failed:${result.errorName}`)
        return done()
      }

      // The team has the message now, so a failed receipt is only logged, never shown as an error.
      if (deps.sendReceipt) {
        const receipt = await deps
          .sendEmail(buildReceipt(data.email, { fromEmail: deps.fromEmail, teamEmail: deps.toEmail }))
          .catch((error: unknown) => ({ ok: false as const, errorName: error instanceof Error ? error.name : 'unknown' }))
        if (!receipt.ok) problems.push(`receipt_failed:${receipt.errorName}`)
      }

      return done()
    } catch (error) {
      // Only the error's type goes in the log, never the request.
      return finish('SERVER_ERROR', undefined, error instanceof Error ? error.name : 'unknown')
    }
  }
}
