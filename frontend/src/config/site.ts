/**
 * Company details used across the site. Edit this file to change contact
 * details, links and branding text; components read from here.
 *
 * Values set to `null` are not configured yet: anything that depends on them
 * (a WhatsApp button, a social link...) is hidden until a real value is added.
 */
export const site = {
  name: 'CHIP',
  fullName: 'CHIP Solutions',
  /** Used in the footer and as the default meta description. */
  description:
    'CHIP Solutions is a young technology team in Rwanda offering IT support, web and mobile development and custom software for individuals, businesses and organisations.',
  /** Production URL without a trailing slash, e.g. https://chip.rw. Used for canonical and social links. */
  url: 'https://chip-solutions.vercel.app' as string | null,

  email: 'chipsolutions4@gmail.com',
  /**
   * Team phone numbers as shown on the site (international format, spaces allowed).
   * `whatsapp: true` adds a WhatsApp link next to the number. Empty list = none shown.
   */
  phones: [
    { number: '+250 785 612 438', whatsapp: true },
    { number: '+250 795 595 077', whatsapp: true },
  ] as { number: string; whatsapp: boolean }[],
  location: 'Kigali, Rwanda',

  social: {
    github: null as string | null,
    linkedin: null as string | null,
    x: null as string | null,
    instagram: null as string | null,
  },
} as const

/** Main menu. `key` names the label in src/i18n (common.nav). */
export type NavItem = { key: 'work' | 'services' | 'about' | 'contact'; to: string }

export const mainNav: NavItem[] = [
  { key: 'work', to: '/work' },
  { key: 'services', to: '/services' },
  { key: 'about', to: '/about' },
  { key: 'contact', to: '/contact' },
]

/** Where the main call to action goes; its label is common.cta in src/i18n. */
export const primaryCta = { to: '/contact' }

const socialLabels: Record<keyof typeof site.social, string> = {
  github: 'GitHub',
  linkedin: 'LinkedIn',
  x: 'X',
  instagram: 'Instagram',
}

/** Social links that have a URL configured, in display order. */
export function configuredSocialLinks() {
  return (Object.keys(site.social) as (keyof typeof site.social)[])
    .filter((key) => site.social[key])
    .map((key) => ({ label: socialLabels[key], href: site.social[key] as string }))
}

/** A WhatsApp chat link for a number written with spaces, e.g. '+250 785 612 438' -> 'https://wa.me/250785612438'. */
export function whatsappHref(phone: string, message?: string) {
  const text = message ? `?text=${encodeURIComponent(message)}` : ''
  return `https://wa.me/${phone.replace(/\D/g, '')}${text}`
}

/** A `tel:` link for a phone number written with spaces, e.g. '+250 785 612 438' -> 'tel:+250785612438'. */
export function telHref(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, '')}`
}
