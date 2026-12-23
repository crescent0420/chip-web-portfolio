/**
 * Rules for the contact form, shared by the form in the browser and by the
 * /api/contact function on the server, so both always check the same things.
 * See docs/api.md section 2.
 *
 * Imports in this folder end in ".js" on purpose: Vercel turns each .ts file into a
 * .js file and Node.js needs the full file name. TypeScript and Vite understand it.
 */
import { z } from 'zod'
import { services } from '../data/services.js'

export const OTHER_SERVICE = 'other'
const serviceIds = new Set([...services.map((s) => s.id), OTHER_SERVICE])

/** Largest request body the API reads, in bytes. */
export const MAX_BODY_BYTES = 16 * 1024

export const contactSchema = z.object({
  name: z
    .string({ error: 'Enter your name.' })
    .trim()
    .min(2, 'Enter your name (at least 2 characters).')
    .max(100, 'Keep your name under 100 characters.'),
  email: z
    .string({ error: 'Enter your email address.' })
    .trim()
    .max(254, 'This email address is too long.')
    .pipe(z.email('Enter a valid email address.')),
  phone: z
    .string({ error: 'Enter a valid phone number.' })
    .trim()
    .max(30, 'Keep the phone number under 30 characters.')
    .regex(/^[0-9+\-() ]*$/, 'Use only digits, spaces and + - ( ).')
    .optional()
    .default(''),
  service: z
    .string({ error: 'Choose a service from the list.' })
    .trim()
    .refine((value) => value === '' || serviceIds.has(value), 'Choose a service from the list.')
    .optional()
    .default(''),
  message: z
    .string({ error: 'Write a message.' })
    .trim()
    .min(10, 'Tell us a little more (at least 10 characters).')
    .max(5000, 'Keep your message under 5,000 characters.'),
  /** Honeypot: hidden from people, so a filled value means a bot. */
  website: z.string().optional().default(''),
})

/** What the form sends. */
export type ContactInput = z.input<typeof contactSchema>
/** The same data after checking and trimming. */
export type ContactData = z.output<typeof contactSchema>

/** One message per field that failed, e.g. { email: 'Enter a valid email address.' }. */
export function fieldErrors(error: z.ZodError): Record<string, string> {
  const errors: Record<string, string> = {}
  for (const issue of error.issues) {
    const field = String(issue.path[0] ?? 'form')
    errors[field] ??= issue.message
  }
  return errors
}

/** The service's title for the email, or "General" when none was chosen. */
export function serviceLabel(id: string): string {
  if (id === OTHER_SERVICE) return 'Other'
  return services.find((s) => s.id === id)?.title ?? 'General'
}
