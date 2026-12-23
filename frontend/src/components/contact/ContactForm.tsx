import { useRef, useState, type FormEvent } from 'react'
import { site } from '../../config/site'
import { services } from '../../data/services'
import type { ContactResponse } from '../../lib/contact-handler'
import { contactSchema, fieldErrors, OTHER_SERVICE, type ContactInput } from '../../lib/contact-schema'
import { ArrowRight } from '../ui/Arrows'

type Status =
  | { kind: 'idle' }
  | { kind: 'sending' }
  | { kind: 'sent'; message: string }
  | { kind: 'error'; message: string; showEmail: boolean }

const empty: Required<ContactInput> = { name: '', email: '', phone: '', service: '', message: '', website: '' }
const fieldOrder = ['name', 'email', 'phone', 'service', 'message'] as const

/**
 * The contact form. It checks the same rules as the server (src/lib/contact-schema.ts)
 * before sending, then posts JSON to /api/contact (docs/api.md).
 */
export function ContactForm({ initialService = '' }: { initialService?: string }) {
  const [values, setValues] = useState({ ...empty, service: initialService })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [status, setStatus] = useState<Status>({ kind: 'idle' })
  const form = useRef<HTMLFormElement>(null)

  const update = (field: keyof typeof values, value: string) => {
    setValues((v) => ({ ...v, [field]: value }))
    if (errors[field]) setErrors(({ [field]: _removed, ...rest }) => rest)
  }

  const focusFirstError = (found: Record<string, string>) => {
    const first = fieldOrder.find((f) => found[f])
    if (first) form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault()
    if (status.kind === 'sending') return

    const checked = contactSchema.safeParse(values)
    if (!checked.success) {
      const found = fieldErrors(checked.error)
      setErrors(found)
      setStatus({ kind: 'idle' })
      focusFirstError(found)
      return
    }

    setStatus({ kind: 'sending' })
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      })
      const body = (await response.json()) as ContactResponse
      if (body.success) {
        setValues({ ...empty })
        setErrors({})
        setStatus({ kind: 'sent', message: body.message })
        return
      }
      if (body.code === 'VALIDATION_ERROR' && body.errors) {
        setErrors(body.errors)
        setStatus({ kind: 'idle' })
        focusFirstError(body.errors)
        return
      }
      setStatus({ kind: 'error', message: body.message, showEmail: body.code !== 'PAYLOAD_TOO_LARGE' })
    } catch {
      setStatus({ kind: 'error', message: 'We couldn’t reach the server.', showEmail: true })
    }
  }

  if (status.kind === 'sent') {
    return (
      <div className="rounded-[1.25rem] bg-paper-2 p-8" role="status">
        <p className="display-lg text-3xl">Message sent.</p>
        <p className="mt-4 text-lg text-muted">{status.message}</p>
        <button type="button" className="btn btn-outline mt-8" onClick={() => setStatus({ kind: 'idle' })}>
          Send another message
        </button>
      </div>
    )
  }

  const describedBy = (field: string) => (errors[field] ? `${field}-error` : undefined)
  const errorFor = (field: string) =>
    errors[field] ? (
      <p id={`${field}-error`} className="field-error">
        {errors[field]}
      </p>
    ) : null

  return (
    <form ref={form} onSubmit={onSubmit} noValidate aria-describedby="form-note" className="grid gap-8">
      <p id="form-note" className="text-sm text-muted">
        Fields marked <span aria-hidden="true">*</span>
        <span className="sr-only">with a star</span> are required.
      </p>

      <div className="grid gap-8 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="name">Your name *</label>
          <input id="name" name="name" className="field" autoComplete="name" required
            value={values.name} onChange={(e) => update('name', e.target.value)}
            aria-invalid={errors.name ? true : undefined} aria-describedby={describedBy('name')} />
          {errorFor('name')}
        </div>
        <div>
          <label className="label" htmlFor="email">Email *</label>
          <input id="email" name="email" type="email" className="field" autoComplete="email" required
            value={values.email} onChange={(e) => update('email', e.target.value)}
            aria-invalid={errors.email ? true : undefined} aria-describedby={describedBy('email')} />
          {errorFor('email')}
        </div>
        <div>
          <label className="label" htmlFor="phone">Phone or WhatsApp <span className="font-normal text-muted">(optional)</span></label>
          <input id="phone" name="phone" type="tel" className="field" autoComplete="tel"
            value={values.phone} onChange={(e) => update('phone', e.target.value)}
            aria-invalid={errors.phone ? true : undefined} aria-describedby={describedBy('phone')} />
          {errorFor('phone')}
        </div>
        <div>
          <label className="label" htmlFor="service">What do you need? <span className="font-normal text-muted">(optional)</span></label>
          <select id="service" name="service" className="field"
            value={values.service} onChange={(e) => update('service', e.target.value)}
            aria-invalid={errors.service ? true : undefined} aria-describedby={describedBy('service')}>
            <option value="">Not sure yet</option>
            {services.map((s) => (
              <option key={s.id} value={s.id}>{s.title}</option>
            ))}
            <option value={OTHER_SERVICE}>Something else</option>
          </select>
          {errorFor('service')}
        </div>
      </div>

      <div>
        <label className="label" htmlFor="message">Tell us about it *</label>
        <textarea id="message" name="message" rows={6} className="field resize-y" required
          placeholder="What is the problem, and what would a good result look like?"
          value={values.message} onChange={(e) => update('message', e.target.value)}
          aria-invalid={errors.message ? true : undefined} aria-describedby={describedBy('message')} />
        {errorFor('message')}
      </div>

      {/* Honeypot: hidden from people and screen readers; bots fill it (docs/api.md). */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off"
          value={values.website} onChange={(e) => update('website', e.target.value)} />
      </div>

      <div className="flex flex-wrap items-center gap-6">
        <button type="submit" className="btn btn-primary" disabled={status.kind === 'sending'}>
          {status.kind === 'sending' ? 'Sending…' : 'Send message'} <ArrowRight />
        </button>
        <p className="text-sm text-muted">We only use your details to reply to you.</p>
      </div>

      <div aria-live="polite">
        {status.kind === 'error' && (
          <p className="rounded-xl border border-[#b42318] p-4 text-[#b42318]" role="alert">
            {status.message}{' '}
            {status.showEmail && (
              <>
                Please email us at{' '}
                <a className="font-semibold underline" href={`mailto:${site.email}`}>{site.email}</a>.
              </>
            )}
          </p>
        )}
      </div>
    </form>
  )
}
