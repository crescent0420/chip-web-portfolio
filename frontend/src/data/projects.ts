/**
 * Projects the team built together. Personal projects live on each member's own
 * portfolio (linked from the Work page), not here.
 */
export type ProjectStatus = 'Live' | 'Complete' | 'In progress'

export type Project = {
  id: string
  name: string
  /** One line: the problem it solves. */
  summary: string
  /** What we built, as short points. */
  built: string[]
  tech: string[]
  /** Team members who worked on it. */
  members: string[]
  status: ProjectStatus
  year: number
  /** Where it started, if anywhere special. */
  origin?: string
  links: { label: string; href: string }[]
  image?: { src: string; alt: string }
}

export const projects: Project[] = [
  {
    id: 'inzira',
    name: 'Inzira',
    summary:
      'Visitors to Kigali say when they are free and what they enjoy; Inzira plans a route of local experiences that fits the gap and lets them book.',
    built: [
      'Route planner with travel time between stops',
      'Instant booking with a code guests show at the door',
      'Host and admin areas: listings, days off, check-in, earnings',
    ],
    tech: ['Django', 'PostgreSQL', 'Render'],
    members: ['Mugwaneza Parfait', 'Ishimwe Crescent'],
    status: 'Live',
    year: 2026,
    origin: 'Started as Team CHIP’s hackathon project',
    links: [{ label: 'Visit Inzira', href: 'https://inzira-6z8q.onrender.com' }],
    image: {
      src: '/work/inzira.jpg',
      alt: 'Inzira home page: “Kigali, between your meetings” with a form to plan a route.',
    },
  },
]
