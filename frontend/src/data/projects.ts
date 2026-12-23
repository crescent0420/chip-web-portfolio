/**
 * Projects the team built together. A member's personal project only moves here
 * once the team really works on it together or delivers it for a client.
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
  /** The full story, shown on the Work page: problem, approach, result. */
  caseStudy?: {
    problem: string
    approach: string[]
    result: string[]
  }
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
    caseStudy: {
      problem:
        'People visiting Kigali for work often have a few free hours between meetings but no easy way to use them: local experiences are hard to find, hard to fit around a schedule and usually booked by phone or chat.',
      approach: [
        'Started at a hackathon as Team CHIP’s idea, built on a hosted app platform.',
        'Rebuilt from scratch as our own Django and PostgreSQL app, so we control the data, the rules and the cost.',
        'Wrote the requirements, database design and API design first, then built and tested one step at a time.',
        'Guests plan a route that fits their free time, book instantly and get a pass with a QR code; hosts apply, are checked by an admin, then list activities and scan passes at the door.',
      ],
      result: [
        'Live since December 2026, with try-it-yourself demo logins for a host and an admin.',
        'Over 700 automated tests run on every change before it goes live.',
        'Booking passes tested on real phones, including scanning the QR code at the door.',
      ],
    },
  },
]
