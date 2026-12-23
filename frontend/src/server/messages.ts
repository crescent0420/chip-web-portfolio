/**
 * Where contact messages are kept: two tables in the team's Postgres database (Neon).
 * Only the server uses this file. The admin inbox (/admin) reads it through /api/admin.
 * Design: docs/admin.md.
 */
import type { Sql } from 'postgres'
import type { ContactData } from '../lib/contact-schema.js'

/** One message as the inbox shows it. Dates are ISO strings so they travel as JSON. */
export type StoredMessage = {
  id: number
  receivedAt: string
  name: string
  email: string
  phone: string
  service: string
  message: string
  handledAt: string | null
}

export type MessageFilter = 'open' | 'handled' | 'all'

export type MessageStore = {
  save(data: ContactData, receivedAt: Date): Promise<void>
  /** Newest first, at most `limit`. */
  list(filter: MessageFilter, limit?: number): Promise<StoredMessage[]>
  counts(): Promise<{ open: number; handled: number }>
  /** False when no message has this id. */
  setHandled(id: number, handled: boolean, at: Date): Promise<boolean>
  /** False when no message has this id. */
  remove(id: number): Promise<boolean>
  /** Wrong admin passwords in the window, from this address and from everyone. */
  failedLogins(ip: string, since: Date): Promise<{ fromIp: number; total: number }>
  recordFailedLogin(ip: string, at: Date): Promise<void>
}

/**
 * Creates the tables when they do not exist yet. Safe to run many times: it changes
 * nothing when they are already there. The function runs it once per cold start.
 */
export async function createTables(sql: Sql) {
  await sql`
    create table if not exists contact_messages (
      id          bigint generated always as identity primary key,
      received_at timestamptz not null,
      name        text not null,
      email       text not null,
      phone       text not null default '',
      service     text not null default '',
      message     text not null,
      handled_at  timestamptz
    )`
  await sql`create index if not exists contact_messages_received on contact_messages (received_at desc)`
  await sql`
    create table if not exists admin_login_failures (
      ip text not null,
      at timestamptz not null
    )`
  await sql`create index if not exists admin_login_failures_at on admin_login_failures (at)`
}

type Row = {
  id: string
  received_at: Date
  name: string
  email: string
  phone: string
  service: string
  message: string
  handled_at: Date | null
}

function toMessage(row: Row): StoredMessage {
  return {
    // Postgres bigint arrives as text; our ids stay far below Number.MAX_SAFE_INTEGER.
    id: Number(row.id),
    receivedAt: row.received_at.toISOString(),
    name: row.name,
    email: row.email,
    phone: row.phone,
    service: row.service,
    message: row.message,
    handledAt: row.handled_at ? row.handled_at.toISOString() : null,
  }
}

export function createMessageStore(sql: Sql): MessageStore {
  return {
    async save(data, receivedAt) {
      await sql`
        insert into contact_messages (received_at, name, email, phone, service, message)
        values (${receivedAt}, ${data.name}, ${data.email}, ${data.phone}, ${data.service}, ${data.message})`
    },

    async list(filter, limit = 200) {
      const rows = await sql<Row[]>`
        select id, received_at, name, email, phone, service, message, handled_at
        from contact_messages
        where ${filter === 'open' ? sql`handled_at is null` : filter === 'handled' ? sql`handled_at is not null` : sql`true`}
        order by received_at desc, id desc
        limit ${limit}`
      return rows.map(toMessage)
    },

    async counts() {
      const [row] = await sql<{ open: string; handled: string }[]>`
        select count(*) filter (where handled_at is null) as open,
               count(*) filter (where handled_at is not null) as handled
        from contact_messages`
      return { open: Number(row.open), handled: Number(row.handled) }
    },

    async setHandled(id, handled, at) {
      const result = await sql`
        update contact_messages set handled_at = ${handled ? at : null} where id = ${id}`
      return result.count > 0
    },

    async remove(id) {
      const result = await sql`delete from contact_messages where id = ${id}`
      return result.count > 0
    },

    async failedLogins(ip, since) {
      const [row] = await sql<{ from_ip: string; total: string }[]>`
        select count(*) filter (where ip = ${ip}) as from_ip, count(*) as total
        from admin_login_failures
        where at > ${since}`
      return { fromIp: Number(row.from_ip), total: Number(row.total) }
    },

    async recordFailedLogin(ip, at) {
      await sql`insert into admin_login_failures (ip, at) values (${ip}, ${at})`
      // Old attempts no longer count, so the table never grows past a day of them.
      await sql`delete from admin_login_failures where at < ${new Date(at.getTime() - 24 * 60 * 60 * 1000)}`
    },
  }
}
