/**
 * The team, as each member described themselves (23 Dec 2026).
 * A link is only shown when it is set; no placeholder links.
 */
export type TeamLink = { label: 'GitHub' | 'LinkedIn' | 'Portfolio' | 'Résumé'; href: string }

/** A member's own project, listed by name, with a link where one exists. */
export type WorkItem = {
  title: string
  link?: { label: 'Live site' | 'Source' | 'Résumé'; href: string }
}

export type TeamMember = {
  name: string
  /** Empty until the member sends it. */
  role: string
  bio: string
  /** Square photo in public/team/, at least 320 x 320. Initials are shown without one. */
  photo?: string
  links: TeamLink[]
  /** Their own projects, shown on the Work page. */
  work?: WorkItem[]
}

// Listed in the order that spells C.H.I.P: Crescent, Hategekimana, Iradukunda, Parfait.
export const team: TeamMember[] = [
  {
    name: 'Ishimwe Crescent',
    role: 'Full-Stack & Mobile Developer',
    bio: 'I turn everyday problems into working web and mobile apps, from Spring Boot APIs to Flutter.',
    photo: '/team/ishimwe-crescent.jpg',
    links: [
      { label: 'Portfolio', href: 'https://v0-ishimwe-crescent.vercel.app' },
      { label: 'GitHub', href: 'https://github.com/crescent0420' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ishimwe-crescent/' },
    ],
    work: [
      {
        title: 'Simba Supermarket',
        link: { label: 'Live site', href: 'https://simba-supermarket-sepia.vercel.app' },
      },
      {
        title: 'Isango',
        link: { label: 'Live site', href: 'https://isango-app-3d075.web.app' },
      },
      {
        title: 'DreamHome',
        link: { label: 'Live site', href: 'https://dreamhome-qdin.onrender.com' },
      },
      {
        title: 'ACMS',
        link: { label: 'Live site', href: 'https://acms-028j.onrender.com' },
      },
      {
        title: 'Gana',
        link: { label: 'Live site', href: 'https://gana-kigali.onrender.com' },
      },
      {
        title: 'CampusCart',
        link: { label: 'Live site', href: 'https://campuscart-ur.vercel.app' },
      },
    ],
  },
  {
    name: 'Hategekimana Omar',
    // Temporary role chosen by Crescent's request (23 Dec 2026); Omar will send his own.
    role: 'Software Developer',
    bio: '',
    photo: '/team/hategekimana-omar.jpg',
    links: [],
  },
  {
    name: 'Iradukunda Hirwa Divin',
    role: 'Cybersecurity Specialist / IT Support',
    bio: 'Computer Science student at CCNY focused on Cybersecurity. I break things to help make them safer.',
    photo: '/team/iradukunda-hirwa-divin.jpg',
    links: [
      { label: 'Résumé', href: 'https://github.com/HirwaDivin1/HirwaDivin1/blob/main/Hirwa_Divin_Resume.pdf' },
      { label: 'GitHub', href: 'https://github.com/HirwaDivin1' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/hirwadivin/' },
    ],
    work: [
      {
        title: 'Distributed SSH Blocklist',
        link: { label: 'Résumé', href: 'https://github.com/HirwaDivin1/HirwaDivin1/blob/main/Hirwa_Divin_Resume.pdf' },
      },
      { title: 'BYTE website API' },
      { title: 'Employee work-time tracker' },
      { title: 'Hack The Box Academy' },
    ],
  },
  {
    name: 'Mugwaneza Parfait',
    role: 'Backend / Full-Stack Developer / IT Support',
    bio: 'Not waiting for the future to happen—showing up every day to build it.',
    photo: '/team/mugwaneza-parfait.jpg',
    links: [
      { label: 'Portfolio', href: 'https://mugwaneza-parfait-portfolio.vercel.app/' },
      { label: 'GitHub', href: 'https://github.com/Parfai27' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/mugwaneza-parfait/' },
    ],
    work: [
      {
        title: 'Akazi',
        link: { label: 'Live site', href: 'https://akazi.co.rw' },
      },
      {
        title: 'Eagles Apartment',
        link: { label: 'Live site', href: 'https://eagles-apartment.netlify.app' },
      },
      {
        title: 'Ishurio',
        link: { label: 'Live site', href: 'https://ishurio.vercel.app/' },
      },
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
