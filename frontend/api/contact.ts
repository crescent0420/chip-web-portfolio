/**
 * POST /api/contact: a Vercel serverless function (Node.js).
 * It only connects the real pieces (environment variables, Resend, the database, the log) to the
 * logic in src/lib/contact-handler.ts. Design: docs/api.md.
 */
import { Resend } from 'resend'
import { createContactHandler, DEFAULT_FROM_EMAIL, type SendEmail } from '../src/lib/contact-handler.js'
import { createRateLimiter } from '../src/lib/rate-limit.js'
import { getStore } from './_db.js'

const apiKey = process.env.RESEND_API_KEY
const resend = apiKey ? new Resend(apiKey) : null

const sendEmail: SendEmail | null = resend
  ? async (email) => {
      const { error } = await resend.emails.send(email)
      return error ? { ok: false, errorName: error.name } : { ok: true }
    }
  : null

// A sender of our own means the team verified its domain in Resend; only then can
// Resend deliver to visitors, so only then is the "we got your message" note sent.
// With a database connected, every message is also kept for the admin inbox (/admin).
const store = getStore()

const ownSender = process.env.CONTACT_FROM_EMAIL || undefined

const handle = createContactHandler({
  toEmail: process.env.CONTACT_TO_EMAIL || undefined,
  fromEmail: ownSender ?? DEFAULT_FROM_EMAIL,
  sendReceipt: Boolean(ownSender) && process.env.CONTACT_RECEIPT !== 'off',
  sendEmail,
  saveMessage: store ? (data, receivedAt) => store.save(data, receivedAt) : null,
  // Lives as long as this copy of the function stays warm.
  limiter: createRateLimiter({ limit: 5, windowMs: 60 * 60 * 1000 }),
  log: (entry) => {
    const line = JSON.stringify({ route: '/api/contact', ...entry })
    if (entry.code === 'SENT' || entry.code === 'VALIDATION_ERROR') console.info(line)
    else console.warn(line)
  },
})

export default { fetch: handle }
