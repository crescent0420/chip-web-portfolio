/** Connects the admin logic (src/server/admin-handler.ts) to the real settings and database. */
import { createAdminHandler } from '../src/server/admin-handler.js'
import { getStore } from './_db.js'

export const handleAdmin = createAdminHandler({
  password: process.env.ADMIN_PASSWORD || undefined,
  store: getStore(),
  log: (entry) => {
    const line = JSON.stringify({ route: '/api/admin', ...entry })
    if (entry.code === 'SERVER_ERROR' || entry.code === 'TOO_MANY_TRIES') console.warn(line)
    else console.info(line)
  },
})
