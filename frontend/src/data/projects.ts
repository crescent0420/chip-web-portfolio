/**
 * Projects the team built together. A member's personal project only moves here
 * once the team really works on it together or delivers it for a client.
 *
 * Facts that are the same in every language live here; the texts (summary, case
 * study, picture description...) live in src/i18n under project.items.<id>.
 */
import type { en } from '../i18n/en.js'

export type ProjectStatus = 'Live' | 'Complete' | 'In progress'

export type Project = {
  id: keyof typeof en.project.items
  name: string
  tech: string[]
  /** Team members who worked on it. */
  members: string[]
  status: ProjectStatus
  year: number
  /** The main link (live site), labelled with the `visit` text. */
  href: string
  /** Picture in public/work/, 960 x 600. */
  image?: string
}

export const projects: Project[] = [
  {
    id: 'inzira',
    name: 'Inzira',
    tech: ['Django', 'PostgreSQL', 'Render'],
    members: ['Mugwaneza Parfait', 'Ishimwe Crescent'],
    status: 'Live',
    year: 2026,
    href: 'https://inzira-6z8q.onrender.com',
    image: '/work/inzira.jpg',
  },
]
