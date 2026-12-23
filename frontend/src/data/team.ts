/**
 * The team, as each member described themselves (23 Dec 2026).
 * A link is only shown when it is set; no placeholder links.
 */
export type TeamLink = { label: 'GitHub' | 'LinkedIn' | 'Portfolio' | 'Résumé'; href: string }

export type TeamMember = {
  name: string
  /** Empty until the member sends it. */
  role: string
  bio: string
  /** Square photo in public/team/, at least 320 x 320. Initials are shown without one. */
  photo?: string
  links: TeamLink[]
}

// Listed in the order that spells C.H.I.P: Crescent, Hategekimana, Iradukunda, Parfait.
export const team: TeamMember[] = [
  {
    name: 'Ishimwe Crescent',
    role: 'Full-Stack & Mobile Developer',
    bio: 'IT student at the University of Rwanda who turns everyday problems into working web and mobile apps, from Spring Boot APIs to Flutter.',
    photo: '/team/ishimwe-crescent.jpg',
    links: [
      { label: 'Portfolio', href: 'https://v0-ishimwe-crescent.vercel.app' },
      { label: 'GitHub', href: 'https://github.com/crescent0420' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ishimwe-crescent/' },
    ],
  },
  {
    name: 'Hategekimana Omar',
    role: '',
    bio: '',
    links: [],
  },
  {
    name: 'Iradukunda Hirwa Divin',
    role: 'Cybersecurity Specialist / IT Support',
    bio: 'Computer Science student at CCNY focused on Cybersecurity. I break things to help make them safer.',
    links: [
      { label: 'Résumé', href: 'https://github.com/HirwaDivin1/HirwaDivin1/blob/main/Hirwa_Divin_Resume.pdf' },
      { label: 'GitHub', href: 'https://github.com/HirwaDivin1' },
    ],
  },
  {
    name: 'Mugwaneza Parfait',
    role: 'Backend / Full-Stack Developer / IT Support',
    bio: 'Not waiting for the future to happen—showing up every day to build it.',
    links: [
      { label: 'Portfolio', href: 'https://mugwaneza-parfait-portfolio.vercel.app/' },
      { label: 'GitHub', href: 'https://github.com/Parfai27' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/mugwaneza-parfait/' },
    ],
  },
]

/** "Mugwaneza Parfait" -> "MP" for the avatar circle. */
export function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('')
}
