/**
 * Services offered (confirmed by the team, 23 Dec 2026).
 * The texts live in src/i18n (English in en.ts, the source); this file only lists them
 * in order. `id` is used for links like /services#web-development and by the contact
 * form, so keep it stable.
 */
import { en } from '../i18n/en.js'

export type ServiceId = keyof typeof en.services.items

export type Service = { id: ServiceId } & (typeof en.services.items)[ServiceId]

/** In English: used by the contact rules and the email the team receives. */
export const services: Service[] = (Object.keys(en.services.items) as ServiceId[]).map((id) => ({
  id,
  ...en.services.items[id],
}))
