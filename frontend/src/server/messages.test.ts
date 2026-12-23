/**
 * Runs the real SQL against a real Postgres database. Needs TEST_DATABASE_URL (CI starts a
 * Postgres for it; locally see docs/admin.md). Without it these tests are reported as skipped.
 */
import postgres from 'postgres'
import { afterAll, beforeEach, describe, expect, it } from 'vitest'
import { createMessageStore, createTables } from './messages'

const url = process.env.TEST_DATABASE_URL
const sql = url ? postgres(url, { max: 1, onnotice: () => {} }) : null

const sample = { name: 'Aline Uwase', email: 'aline@example.com', phone: '+250 788 000 000', service: 'web-development', message: 'We need a website.', website: '' }
const at = (minute: number) => new Date(Date.UTC(2026, 11, 23, 10, minute))

describe.skipIf(!sql)('message store (Postgres)', () => {
  const db = sql!
  const store = createMessageStore(db)

  beforeEach(async () => {
    await db`drop table if exists contact_messages, admin_login_failures`
    await createTables(db)
  })
  afterAll(() => db.end())

  it('creating the tables twice is harmless', async () => {
    await createTables(db)
    expect(await store.counts()).toEqual({ open: 0, handled: 0 })
  })

  it('saves a message and lists it with every field', async () => {
    await store.save(sample, at(0))
    const [message] = await store.list('all')
    expect(message).toEqual({
      id: expect.any(Number),
      receivedAt: '2026-12-23T10:00:00.000Z',
      name: 'Aline Uwase',
      email: 'aline@example.com',
      phone: '+250 788 000 000',
      service: 'web-development',
      message: 'We need a website.',
      handledAt: null,
    })
  })

  it('lists newest first, filters open and handled, and counts them', async () => {
    await store.save({ ...sample, name: 'First' }, at(1))
    await store.save({ ...sample, name: 'Second' }, at(2))
    await store.save({ ...sample, name: 'Third' }, at(3))
    const [third, second] = await store.list('all')
    expect([third.name, second.name]).toEqual(['Third', 'Second'])

    expect(await store.setHandled(second.id, true, at(5))).toBe(true)
    expect((await store.list('open')).map((m) => m.name)).toEqual(['Third', 'First'])
    const handled = await store.list('handled')
    expect(handled.map((m) => m.name)).toEqual(['Second'])
    expect(handled[0].handledAt).toBe('2026-12-23T10:05:00.000Z')
    expect(await store.counts()).toEqual({ open: 2, handled: 1 })

    expect(await store.setHandled(second.id, false, at(6))).toBe(true)
    expect(await store.counts()).toEqual({ open: 3, handled: 0 })
    expect(await store.list('all', 2)).toHaveLength(2)
  })

  it('says when there is no such message', async () => {
    expect(await store.setHandled(12345, true, at(0))).toBe(false)
    expect(await store.remove(12345)).toBe(false)
  })

  it('deletes a message', async () => {
    await store.save(sample, at(0))
    const [message] = await store.list('all')
    expect(await store.remove(message.id)).toBe(true)
    expect(await store.list('all')).toEqual([])
  })

  it('keeps text exactly as sent, quotes and all', async () => {
    const tricky = "Robert'); drop table contact_messages; --\nline two"
    await store.save({ ...sample, message: tricky }, at(0))
    expect((await store.list('all'))[0].message).toBe(tricky)
  })

  it('counts wrong passwords in the window and forgets ones older than a day', async () => {
    await store.recordFailedLogin('1.1.1.1', at(0))
    await store.recordFailedLogin('1.1.1.1', at(10))
    await store.recordFailedLogin('2.2.2.2', at(10))
    expect(await store.failedLogins('1.1.1.1', at(5))).toEqual({ fromIp: 1, total: 2 })
    expect(await store.failedLogins('3.3.3.3', at(-1))).toEqual({ fromIp: 0, total: 3 })

    await store.recordFailedLogin('2.2.2.2', new Date(at(0).getTime() + 25 * 60 * 60 * 1000))
    const [{ count }] = await db<{ count: string }[]>`select count(*) from admin_login_failures`
    expect(Number(count)).toBe(1)
  })
})
