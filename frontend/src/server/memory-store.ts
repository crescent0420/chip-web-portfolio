import type { MessageStore, StoredMessage } from './messages.js'

/**
 * A message store that keeps everything in memory and behaves like the Postgres one
 * (messages.ts, tested against a real database in messages.test.ts). Only for tests:
 * the unit tests and the browser tests (e2e/admin.spec.ts) use it.
 */
export function memoryStore(): MessageStore & { messages: StoredMessage[]; failures: { ip: string; at: Date }[] } {
  const messages: StoredMessage[] = []
  const failures: { ip: string; at: Date }[] = []
  return {
    messages,
    failures,
    async save(data, at) {
      messages.push({ id: messages.length + 1, receivedAt: at.toISOString(), handledAt: null, name: data.name, email: data.email, phone: data.phone, service: data.service, message: data.message })
    },
    async list(filter) {
      return messages
        .filter((m) => filter === 'all' || (filter === 'open') === (m.handledAt === null))
        .toReversed()
    },
    async counts() {
      return { open: messages.filter((m) => !m.handledAt).length, handled: messages.filter((m) => m.handledAt).length }
    },
    async setHandled(id, handled, at) {
      const m = messages.find((x) => x.id === id)
      if (!m) return false
      m.handledAt = handled ? at.toISOString() : null
      return true
    },
    async remove(id) {
      const i = messages.findIndex((x) => x.id === id)
      if (i < 0) return false
      messages.splice(i, 1)
      return true
    },
    async failedLogins(ip, since) {
      const recent = failures.filter((f) => f.at > since)
      return { fromIp: recent.filter((f) => f.ip === ip).length, total: recent.length }
    },
    async recordFailedLogin(ip, at) {
      failures.push({ ip, at })
    },
  }
}
