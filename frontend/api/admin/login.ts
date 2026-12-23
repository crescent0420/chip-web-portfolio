/** /api/admin/login: see src/server/admin-handler.ts and docs/admin.md. */
import { handleAdmin } from '../_admin.js'

export default { fetch: handleAdmin }
