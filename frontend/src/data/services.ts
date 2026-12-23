/**
 * Services offered (confirmed by the team, 23 Dec 2026).
 * `id` is used for links like /services#web-development and by the contact form,
 * so keep it stable.
 */
export type Service = {
  id: string
  title: string
  /** One line for lists and the footer. */
  summary: string
  /** A short paragraph for the Services page. */
  description: string
  /** Typical jobs, shown as a short list. */
  examples: string[]
}

export const services: Service[] = [
  {
    id: 'it-support',
    title: 'IT & technical support',
    summary: 'Hardware repair, software and operating system set-up, and everyday IT help.',
    description:
      'We set up, repair and look after computers, printers and small office networks, install and update software, and help when something stops working.',
    examples: ['Laptop and desktop repair', 'Windows and software installation', 'Office Wi-Fi and network set-up'],
  },
  {
    id: 'web-development',
    title: 'Web development',
    summary: 'Business and portfolio websites, online shops and web applications.',
    description:
      'Fast websites and web apps that work well on phones, from a simple company page to a booking or ordering system with its own database.',
    examples: ['Company and portfolio websites', 'Booking and ordering web apps', 'Online shops'],
  },
  {
    id: 'mobile-development',
    title: 'Mobile app development',
    summary: 'Android and iOS apps that turn manual processes into simple tools.',
    description:
      'Apps for Android and iOS built from one code base, so a paper form, a WhatsApp group or a notebook becomes a tool people can use anywhere.',
    examples: ['Event and booking apps', 'Data collection in the field', 'Apps for members or customers'],
  },
  {
    id: 'custom-software',
    title: 'Custom software',
    summary: 'Management systems and tools built around the way you already work.',
    description:
      'When off-the-shelf software does not fit, we build a system around how your team already works, with the right people seeing the right things.',
    examples: ['Stock and sales management', 'Member, student or client records', 'Internal dashboards'],
  },
  {
    id: 'data-solutions',
    title: 'Database & data solutions',
    summary: 'Well-structured databases, reporting and data you can rely on.',
    description:
      'We design databases, move scattered spreadsheets into one place, clean up existing data and turn it into reports you can actually use.',
    examples: ['Database design', 'From spreadsheets to a database', 'Reports and dashboards'],
  },
  {
    id: 'consulting',
    title: 'IT consulting & digital transformation',
    summary: 'Honest advice on which technology fits your needs and budget.',
    description:
      'Before you spend money, we help you choose: which software, which hardware, and whether you need something new at all.',
    examples: ['Choosing software and hardware', 'Planning a website or app', 'Moving paper processes online'],
  },
]
