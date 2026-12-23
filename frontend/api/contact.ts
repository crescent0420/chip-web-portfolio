/**
 * POST /api/contact: a Vercel serverless function (Node.js).
 * It only connects the real pieces (environment variables, Resend, the log) to the
 * logic in src/lib/contact-handler.ts. Design: docs/api.md.
 */
import { Resend } from 'resend'
import { createContactHandler, DEFAULT_FROM_EMAIL, type SendEmail } from '../src/lib/contact-handler.js'
import { createRateLimiter } from '../src/lib/rate-limit.js'

const apiKey = process.env.RESEND_API_KEY
const resend = apiKey ? new Resend(apiKey) : null

const sendEmail: SendEmail | null = resend
  ? async (email) => {
      const { error } = await resend.emails.send(email)
      return error ? { ok: false, errorName: error.name } : { ok: true }
    }
  : null

const handle = createContactHandler({
  toEmail: process.env.CONTACT_TO_EMAIL || undefined,
  fromEmail: process.env.CONTACT_FROM_EMAIL || DEFAULT_FROM_EMAIL,
  sendEmail,
  // Lives as long as this copy of the function stays warm.
  limiter: createRateLimiter({ limit: 5, windowMs: 60 * 60 * 1000 }),
  log: (entry) => {
    const line = JSON.stringify({ route: '/api/contact', ...entry })
    if (entry.code === 'SENT' || entry.code === 'VALIDATION_ERROR') console.info(line)
    else console.warn(line)
  },
})

export default { fetch: handle }
