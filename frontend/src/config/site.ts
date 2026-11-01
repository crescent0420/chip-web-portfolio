/**
 * Company details used across the site. Edit this file to change contact
 * details, links and branding text; components read from here.
 *
 * Values set to `null` are not configured yet: anything that depends on them
 * (a WhatsApp button, a social link...) is hidden until a real value is added.
 * Strings in [square brackets] are visible placeholders to replace before launch.
 */
export const site = {
  name: 'CHIP',
  fullName: 'CHIP Solutions',
  /** Used in the footer and as the default meta description. */
  description:
    'CHIP Solutions is a young technology team in Rwanda offering IT support, web and mobile development and custom software for individuals, businesses and organisations.',
  /** Production URL without a trailing slash, e.g. https://chip.rw. Used for canonical and social links. */
  url: null as string | null,

  email: 'hello@chip.example', // [TODO] replace with the real company inbox
  phone: null as string | null, // e.g. '+250 7XX XXX XXX'
  /** WhatsApp number in international format, digits only, e.g. '2507XXXXXXXX'. */
  whatsapp: null as string | null,
  location: '[City], Rwanda',

  social: {
    github: null as string | null, // e.g. 'https://github.com/chip-solutions'
    linkedin: null as string | null,
    x: null as string | null,
    instagram: null as string | null,
  },
} as const

export type NavItem = { label: string; to: string }

export const mainNav: NavItem[] = [
  { label: 'Work', to: '/work' },
  { label: 'Services', to: '/services' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

export const primaryCta: NavItem = { label: 'Discuss your project', to: '/contact' }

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

export function whatsappHref(message?: string) {
  if (!site.whatsapp) return null
  const text = message ? `?text=${encodeURIComponent(message)}` : ''
  return `https://wa.me/${site.whatsapp}${text}`
}
