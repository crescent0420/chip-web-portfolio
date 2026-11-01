/**
 * Services offered. DRAFT copy: the founders should review every line before launch.
 * `id` is used for links like /services#web-development, so keep it stable.
 */
export type Service = {
  id: string
  title: string
  /** One line for lists and the footer. */
  summary: string
}

export const services: Service[] = [
  {
    id: 'it-support',
    title: 'IT & technical support',
    summary: 'Hardware repair, software and operating system set-up, and everyday IT help.',
  },
  {
    id: 'web-development',
    title: 'Web development',
    summary: 'Business and portfolio websites, online shops and web applications.',
  },
  {
    id: 'mobile-development',
    title: 'Mobile app development',
    summary: 'Android and iOS apps that turn manual processes into simple tools.',
  },
  {
    id: 'custom-software',
    title: 'Custom software',
    summary: 'Management systems and tools built around the way you already work.',
  },
  {
    id: 'data-solutions',
    title: 'Database & data solutions',
    summary: 'Well-structured databases, reporting and data you can rely on.',
  },
  {
    id: 'consulting',
    title: 'IT consulting & digital transformation',
    summary: 'Honest advice on which technology fits your needs and budget.',
  },
]
