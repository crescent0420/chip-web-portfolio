/**
 * The team's Postgres database (Neon), shared by /api/contact and /api/admin/*.
 * Vercel does not turn files whose name starts with "_" into web addresses.
 * DATABASE_URL is added by Vercel when the Neon database is connected (docs/admin.md).
 */
import postgres from 'postgres'
import { createMessageStore, createTables, type MessageStore } from '../src/server/messages.js'

const url = process.env.DATABASE_URL

// One connection per warm copy of a function is enough for a small site.
// prepare: false because Neon's pooled address does not keep prepared statements.
const sql = url ? postgres(url, { max: 1, prepare: false, idle_timeout: 20, connect_timeout: 10 }) : null

let tablesReady: Promise<void> | null = null

/** The message store, or null when no database is connected. Creates the tables on first use. */
export function getStore(): MessageStore | null {
  if (!sql) return null
  const store = createMessageStore(sql)
  const ready = () => {
    tablesReady ??= createTables(sql).catch((error: unknown) => {
      tablesReady = null // try again on the next request
      throw error
    })
    return tablesReady
  }
  return {
    save: async (...args) => (await ready(), store.save(...args)),
    list: async (...args) => (await ready(), store.list(...args)),
    counts: async () => (await ready(), store.counts()),
    setHandled: async (...args) => (await ready(), store.setHandled(...args)),
    remove: async (...args) => (await ready(), store.remove(...args)),
    failedLogins: async (...args) => (await ready(), store.failedLogins(...args)),
    recordFailedLogin: async (...args) => (await ready(), store.recordFailedLogin(...args)),
  }
}
