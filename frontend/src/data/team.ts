/**
 * The team, as each member described themselves (23 Dec 2026).
 * A link is only shown when it is set; no placeholder links.
 */
export type TeamLink = { label: 'GitHub' | 'LinkedIn' | 'Portfolio' | 'Résumé'; href: string }

/** Something a member built: proof of their work, with a link where one exists. */
export type WorkItem = {
  title: string
  description: string
  tech?: string[]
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
    bio: 'IT student at the University of Rwanda who turns everyday problems into working web and mobile apps, from Spring Boot APIs to Flutter.',
    photo: '/team/ishimwe-crescent.jpg',
    links: [
      { label: 'Portfolio', href: 'https://v0-ishimwe-crescent.vercel.app' },
      { label: 'GitHub', href: 'https://github.com/crescent0420' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ishimwe-crescent/' },
    ],
    work: [
      {
        title: 'Simba Supermarket',
        description: 'Online supermarket for 9 real stores: ordering with a deposit, delivery fees by distance and a staff dashboard.',
        tech: ['Next.js', 'NestJS', 'PostgreSQL'],
        link: { label: 'Live site', href: 'https://simba-supermarket-sepia.vercel.app' },
      },
      {
        title: 'Isango',
        description: 'Campus events app for University of Rwanda students: find, save and submit events, with reminders. Web and Android.',
        tech: ['Flutter', 'Firebase'],
        link: { label: 'Live site', href: 'https://isango-app-3d075.web.app' },
      },
      {
        title: 'DreamHome',
        description: 'Property management system for a letting agency: properties, viewings, leases and staff roles.',
        tech: ['Django', 'PostgreSQL'],
        link: { label: 'Live site', href: 'https://dreamhome-qdin.onrender.com' },
      },
    ],
  },
  {
    name: 'Hategekimana Omar',
    // Temporary role chosen by Crescent's request (23 Dec 2026); Omar will send his own.
    role: 'Software Developer',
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
    work: [
      {
        title: 'Distributed SSH Blocklist',
        description: 'Senior project at CCNY: campuses share bans on SSH attackers once 2 of 3 report the same address. In a lab test, failed logins reaching the third campus fell from 60 to 0.',
        tech: ['Python', 'fail2ban', 'SQLite', 'GitHub Actions'],
        link: { label: 'Résumé', href: 'https://github.com/HirwaDivin1/HirwaDivin1/blob/main/Hirwa_Divin_Resume.pdf' },
      },
      {
        title: 'BYTE website API',
        description: 'Team project: rebuilt the BYTE student club website’s API and deployed it with multi-stage Docker builds on AWS EC2.',
        tech: ['Java', 'Docker', 'AWS EC2'],
      },
      {
        title: 'Employee work-time tracker',
        description: 'Team project in Kigali: a tool to track staff working hours, made faster by choosing the right data structures.',
      },
      {
        title: 'Hack The Box Academy',
        description: '90+ practice targets: network enumeration, exploitation and post-exploitation.',
        tech: ['Nmap', 'Metasploit', 'Wireshark'],
      },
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
    work: [
      {
        title: 'ReelHaven',
        description: 'What’s on in film, TV and anime: trending titles, new episodes, air dates and trailers.',
        link: { label: 'Live site', href: 'https://reelhaven-bice.vercel.app/' },
      },
      {
        title: 'Ishurio',
        description: 'One web app for a school’s register, marks, fees and parent notices, built for how schools in Rwanda run.',
        link: { label: 'Live site', href: 'https://ishurio.vercel.app/' },
      },
      {
        title: 'Zener ID',
        description: 'Identity checks a business can start with one link: reads the ID, checks the person is live and matches the face.',
        tech: ['FastAPI', 'React', 'PostgreSQL', 'OCR'],
        link: { label: 'Source', href: 'https://github.com/Parfai27/Zener-ID' },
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
