/**
 * The team's inbox at /admin: messages from the contact form, kept in the database.
 * It is not linked from the site and asks search engines not to list it. Everything it
 * shows comes from /api/admin/* (src/server/admin-handler.ts), which checks the login.
 * English only: it is a tool for the team, not a page for visitors.
 */
import { useCallback, useEffect, useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import { site, telHref, whatsappHref } from '../config/site'
import { services } from '../data/services'

type Message = {
  id: number
  receivedAt: string
  name: string
  email: string
  phone: string
  service: string
  message: string
  handledAt: string | null
}
type Filter = 'open' | 'handled' | 'all'
type Counts = { open: number; handled: number }

type View =
  | { kind: 'loading' }
  | { kind: 'login'; note?: string }
  | { kind: 'off' }
  | { kind: 'error' }
  | { kind: 'inbox'; filter: Filter; counts: Counts; messages: Message[] }

const kigaliTime = new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Kigali', dateStyle: 'medium', timeStyle: 'short' })

function serviceName(id: string) {
  if (id === 'other') return 'Other'
  return services.find((s) => s.id === id)?.title ?? 'General'
}

async function api(path: string, init: { method?: string; body?: unknown } = {}) {
  const response = await fetch(`/api/admin/${path}`, {
    method: init.method ?? 'GET',
    headers: init.body === undefined ? {} : { 'content-type': 'application/json' },
    body: init.body === undefined ? undefined : JSON.stringify(init.body),
    credentials: 'same-origin',
  })
  let body: { code?: string; [key: string]: unknown } = {}
  try {
    body = await response.json()
  } catch {
    // Not our JSON (for example the local dev server has no /api): treated as an error below.
  }
  return { status: response.status, body }
}

/** Asks the server for one list of messages and turns the answer into what the page shows. */
async function load(filter: Filter): Promise<View> {
  const { status, body } = await api(`messages?filter=${filter}`).catch(() => ({ status: 0, body: {} as Record<string, unknown> }))
  if (status === 200) return { kind: 'inbox', filter, counts: body.counts as Counts, messages: body.messages as Message[] }
  if (status === 401) return { kind: 'login' }
  if (body.code === 'NOT_CONFIGURED') return { kind: 'off' }
  return { kind: 'error' }
}

export function AdminPage() {
  const [view, setView] = useState<View>({ kind: 'loading' })
  const [busy, setBusy] = useState(false)
  const [notice, setNotice] = useState('')

  const show = useCallback(async (filter: Filter) => {
    // Only called while logged in, so a "log in" answer means the login ran out.
    const next = await load(filter)
    setView(next.kind === 'login' ? { kind: 'login', note: 'Your login ran out. Please log in again.' } : next)
  }, [])

  useEffect(() => {
    // Loads the inbox once when the page opens.
    let live = true
    void load('open').then((next) => {
      if (live) setView(next)
    })
    return () => {
      live = false
    }
  }, [])

  async function logIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const password = String(new FormData(event.currentTarget).get('password') ?? '')
    setBusy(true)
    const { status, body } = await api('login', { method: 'POST', body: { password } }).catch(() => ({ status: 0, body: {} as Record<string, unknown> }))
    setBusy(false)
    if (status === 200) return show('open')
    if (body.code === 'WRONG_PASSWORD') return setView({ kind: 'login', note: 'That password is not right.' })
    if (body.code === 'TOO_MANY_TRIES') return setView({ kind: 'login', note: 'Too many wrong passwords. Wait 15 minutes, then try again.' })
    if (body.code === 'NOT_CONFIGURED') return setView({ kind: 'off' })
    setView({ kind: 'login', note: 'Something went wrong. Please try again.' })
  }

  async function logOut() {
    await api('logout', { method: 'POST' }).catch(() => undefined)
    setNotice('')
    setView({ kind: 'login', note: 'You are logged out.' })
  }

  async function change(message: Message, action: 'handled' | 'open' | 'delete') {
    if (view.kind !== 'inbox') return
    if (action === 'delete' && !window.confirm(`Delete the message from ${message.name}? This cannot be undone.`)) return
    setBusy(true)
    const result = await (action === 'delete'
      ? api('messages', { method: 'DELETE', body: { id: message.id } })
      : api('messages', { method: 'PATCH', body: { id: message.id, handled: action === 'handled' } })
    ).catch(() => ({ status: 0, body: {} }))
    setBusy(false)
    if (result.status === 401) return setView({ kind: 'login', note: 'Your login ran out. Please log in again.' })
    if (result.status !== 200 && result.status !== 404) return setNotice('That did not work. Please try again.')
    setNotice(
      action === 'delete' ? `Deleted the message from ${message.name}.`
      : action === 'handled' ? `Marked the message from ${message.name} as handled.`
      : `Moved the message from ${message.name} back to open.`,
    )
    await show(view.filter)
  }

  return (
    <main id="main" className="container-x min-h-svh pt-10 pb-24">
      <title>{`Inbox — ${site.name} admin`}</title>
      <meta name="robots" content="noindex, nofollow" />

      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-6">
        <p className="font-display text-xl font-semibold">{site.name} <span className="text-muted">admin</span></p>
        <div className="flex flex-wrap items-center gap-3">
          <Link to="/" className="link-u text-sm font-medium">View the website</Link>
          {view.kind === 'inbox' && (
            <button type="button" className="btn btn-outline" onClick={logOut}>Log out</button>
          )}
        </div>
      </header>

      {view.kind === 'loading' && <p className="mt-12 text-muted" role="status">Loading…</p>}

      {view.kind === 'off' && (
        <section className="mt-12 max-w-xl">
          <h1 className="display-lg text-4xl">The inbox is switched off.</h1>
          <p className="mt-4 text-lg text-muted">
            It needs a database and an admin password in Vercel. docs/admin.md in the code explains the two steps.
          </p>
        </section>
      )}

      {view.kind === 'error' && (
        <section className="mt-12 max-w-xl">
          <h1 className="display-lg text-4xl">The inbox did not load.</h1>
          <p className="mt-4 text-lg text-muted">Check your connection, then try again.</p>
          <button type="button" className="btn btn-primary mt-8" onClick={() => show('open')}>Try again</button>
        </section>
      )}

      {view.kind === 'login' && (
        <section className="mt-12 max-w-md">
          <h1 className="display-lg text-4xl">Team inbox</h1>
          <p className="mt-4 text-muted">Messages from the contact form. Log in with the admin password.</p>
          <form className="mt-8 grid gap-6" onSubmit={logIn}>
            <div>
              <label className="label" htmlFor="password">Admin password</label>
              <input id="password" name="password" type="password" className="field" autoComplete="current-password" required
                aria-describedby={view.note ? 'login-note' : undefined} />
            </div>
            {view.note && <p id="login-note" className="text-danger" role="alert">{view.note}</p>}
            <div>
              <button type="submit" className="btn btn-primary" disabled={busy}>{busy ? 'Logging in…' : 'Log in'}</button>
            </div>
          </form>
        </section>
      )}

      {view.kind === 'inbox' && (
        <section className="mt-10">
          <h1 className="display-lg text-4xl">Inbox</h1>
          <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Show messages">
            {(['open', 'handled', 'all'] as const).map((filter) => {
              const count = filter === 'all' ? view.counts.open + view.counts.handled : view.counts[filter]
              const label = filter === 'open' ? 'Open' : filter === 'handled' ? 'Handled' : 'All'
              return (
                <button key={filter} type="button" aria-pressed={view.filter === filter}
                  className={`btn ${view.filter === filter ? 'btn-primary' : 'btn-outline'}`}
                  onClick={() => { setNotice(''); void show(filter) }}>
                  {label} ({count})
                </button>
              )
            })}
          </div>

          <p className="mt-6 min-h-6 text-sm text-muted" role="status">{notice}</p>

          {view.messages.length === 0 ? (
            <p className="mt-6 text-lg text-muted">
              {view.filter === 'open' ? 'No open messages. Everything is answered.' : 'No messages here yet.'}
            </p>
          ) : (
            <ul className="mt-4 grid gap-6">
              {view.messages.map((m) => (
                <li key={m.id}>
                  <article className="rounded-[1.25rem] border border-line p-6 md:p-8" aria-labelledby={`m${m.id}`}>
                    <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                      <h2 id={`m${m.id}`} className="font-display text-2xl font-semibold">{m.name}</h2>
                      <p className="text-sm text-muted">
                        <time dateTime={m.receivedAt}>{kigaliTime.format(new Date(m.receivedAt))}</time> (Kigali)
                        {m.handledAt && <> · handled</>}
                      </p>
                    </div>
                    <p className="eyebrow mt-2 text-muted">{serviceName(m.service)}</p>
                    <p className="mt-4 whitespace-pre-wrap break-words text-lg leading-relaxed">{m.message}</p>
                    <dl className="mt-6 grid gap-2 text-sm sm:grid-cols-[auto_1fr] sm:gap-x-6">
                      <dt className="font-semibold">Email</dt>
                      <dd>
                        <a className="underline" href={`mailto:${m.email}?subject=${encodeURIComponent(`Your message to ${site.name}`)}`}>{m.email}</a>
                      </dd>
                      {m.phone && (
                        <>
                          <dt className="font-semibold">Phone</dt>
                          <dd className="flex flex-wrap gap-x-4">
                            <a className="underline" href={telHref(m.phone)}>{m.phone}</a>
                            <a className="underline" href={whatsappHref(m.phone)} target="_blank" rel="noreferrer"
                              aria-label={`WhatsApp ${m.phone} (opens in a new tab)`}>WhatsApp</a>
                          </dd>
                        </>
                      )}
                    </dl>
                    <div className="mt-6 flex flex-wrap gap-3">
                      {m.handledAt ? (
                        <button type="button" className="btn btn-outline" disabled={busy} onClick={() => change(m, 'open')}
                          aria-label={`Move back to open: ${m.name}`}>Move back to open</button>
                      ) : (
                        <button type="button" className="btn btn-primary" disabled={busy} onClick={() => change(m, 'handled')}
                          aria-label={`Mark as handled: ${m.name}`}>Mark as handled</button>
                      )}
                      <button type="button" className="btn btn-outline" disabled={busy} onClick={() => change(m, 'delete')}
                        aria-label={`Delete: ${m.name}`}>Delete</button>
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          )}
          {view.messages.length === 200 && (
            <p className="mt-6 text-sm text-muted">Showing the newest 200. Mark or delete some to see older ones.</p>
          )}
        </section>
      )}
    </main>
  )
}
