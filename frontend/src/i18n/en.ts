/**
 * English: the source text. fr.ts and rw.ts must have exactly the same shape
 * (TypeScript checks it), so no sentence can be forgotten in one language.
 *
 * Not translated on purpose: people's names, project names, team roles and bios
 * (each member's own words), and the email the team receives.
 */
export const en = {
  lang: { name: 'English', short: 'EN', switchLabel: 'Language' },

  common: {
    skip: 'Skip to content',
    nav: { home: 'Home', work: 'Work', services: 'Services', about: 'About', contact: 'Contact', privacy: 'Privacy' },
    cta: 'Discuss your project',
    newTab: '(opens in a new tab)',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    mainNav: 'Main',
    mobileNav: 'Mobile',
    emailUs: 'Email us:',
    backToTop: 'Back to top',
    homeLink: (company: string) => `${company}, home`,
    toDark: 'Switch to dark mode',
    toLight: 'Switch to light mode',
  },

  meta: {
    tagline: 'Practical technology for real problems',
    description:
      'CHIP Solutions is a young technology team in Rwanda offering IT support, web and mobile development and custom software for individuals, businesses and organisations.',
    work: { title: 'Work', description: "Projects the CHIP Solutions team built together, and links to each member's own work." },
    services: { title: 'Services', description: 'IT support, web and mobile development, custom software, data and IT consulting in Kigali.' },
    about: { title: 'About', description: 'Meet the four people behind CHIP Solutions and how we work.' },
    contact: { title: 'Contact', description: 'Tell CHIP Solutions about your project or IT problem. We reply within two working days.' },
    privacy: { title: 'Privacy', description: 'How the CHIP Solutions website handles your information.' },
    notFound: { title: 'Page not found', description: 'The page you were looking for could not be found.' },
  },

  home: {
    eyebrow: 'Technology services team',
    headline: ['Practical technology', 'for the problems', 'you actually have.'],
    intro: (company: string) =>
      `${company} is a team of four building websites, mobile apps and custom software, and keeping computers and systems running, for people and organisations in Rwanda.`,
    builtFor: 'Built for',
    audiences: ['individuals.', 'small businesses.', 'start-ups.', 'community organisations.'],
    explore: 'Explore our work',
    whatWeDo: 'What we do',
    servicesEyebrow: 'Services',
    servicesTitle: 'Six ways we can help.',
    servicesText: 'From fixing the office printer to building the system your business runs on.',
    workEyebrow: 'Our work',
    workTitle: 'Built together, used for real.',
    seeAllWork: 'See all our work',
    teamEyebrow: 'The team',
    teamTitle: 'Four people, one team.',
    teamText: 'Developers, IT support and security, working side by side.',
    meetTeam: 'Meet the team',
    processEyebrow: 'How we work',
    processTitle: 'Simple, clear, step by step.',
  },

  services: {
    eyebrow: 'Services',
    title: 'What we do.',
    intro: 'Six services, one team. Tell us the problem and we will tell you honestly which one fits, or if you need none.',
    listLabel: 'Our services',
    forExample: 'For example',
    askAbout: (service: string) => `Ask about ${service.toLowerCase()}`,
    items: {
      'it-support': {
        title: 'IT & technical support',
        summary: 'Hardware repair, software and operating system set-up, and everyday IT help.',
        description:
          'We set up, repair and look after computers, printers and small office networks, install and update software, and help when something stops working.',
        examples: ['Laptop and desktop repair', 'Windows and software installation', 'Office Wi-Fi and network set-up'],
      },
      'web-development': {
        title: 'Web development',
        summary: 'Business and portfolio websites, online shops and web applications.',
        description:
          'Fast websites and web apps that work well on phones, from a simple company page to a booking or ordering system with its own database.',
        examples: ['Company and portfolio websites', 'Booking and ordering web apps', 'Online shops'],
      },
      'mobile-development': {
        title: 'Mobile app development',
        summary: 'Android and iOS apps that turn manual processes into simple tools.',
        description:
          'Apps for Android and iOS built from one code base, so a paper form, a WhatsApp group or a notebook becomes a tool people can use anywhere.',
        examples: ['Event and booking apps', 'Data collection in the field', 'Apps for members or customers'],
      },
      'custom-software': {
        title: 'Custom software',
        summary: 'Management systems and tools built around the way you already work.',
        description:
          'When off-the-shelf software does not fit, we build a system around how your team already works, with the right people seeing the right things.',
        examples: ['Stock and sales management', 'Member, student or client records', 'Internal dashboards'],
      },
      'data-solutions': {
        title: 'Database & data solutions',
        summary: 'Well-structured databases, reporting and data you can rely on.',
        description:
          'We design databases, move scattered spreadsheets into one place, clean up existing data and turn it into reports you can actually use.',
        examples: ['Database design', 'From spreadsheets to a database', 'Reports and dashboards'],
      },
      consulting: {
        title: 'IT consulting & digital transformation',
        summary: 'Honest advice on which technology fits your needs and budget.',
        description:
          'Before you spend money, we help you choose: which software, which hardware, and whether you need something new at all.',
        examples: ['Choosing software and hardware', 'Planning a website or app', 'Moving paper processes online'],
      },
    },
  },

  process: [
    { title: 'Listen', text: 'We start with your problem, not with a technology. A short call or visit is enough.' },
    { title: 'Plan', text: 'You get a clear written plan: what we will build, how long it takes and what it costs.' },
    { title: 'Build', text: 'You see working versions as we go, so changes happen early, not after launch.' },
    { title: 'Launch & support', text: 'We put it live, show your team how to use it, and stay around for fixes.' },
  ],

  about: {
    eyebrow: 'About',
    title: 'Who we are.',
    intro: (company: string, city: string) =>
      `${company} is a young technology team based in ${city}. We are students and early-career developers who have already built and shipped real systems together.`,
    chip: 'Like the chip in our logo, we want to be the small part that makes everything else work: the website, the app, the database or simply the computer that has to be running on Monday morning.',
    teamEyebrow: 'The team',
    teamTitle: 'The people you will talk to.',
    processEyebrow: 'How we work',
    processTitle: 'Simple, clear, step by step.',
  },

  team: {
    photoOf: (name: string) => `Photo of ${name}`,
    profileSoon: 'Profile coming soon',
    linksOf: (name: string) => `${name}’s links`,
    linkLabels: { GitHub: 'GitHub', LinkedIn: 'LinkedIn', Portfolio: 'Portfolio', Résumé: 'Résumé' },
  },

  work: {
    eyebrow: 'Work',
    title: 'Our projects.',
    intro: 'What we built as a team. Every project here is real and can be opened and tried.',
    teamProjects: 'Team projects',
    ownEyebrow: 'Our own work',
    ownTitle: 'Each of us, individually.',
    ownText: 'Every member also builds on their own. Open any project to see it for yourself.',
    workOf: (name: string) => `${name}’s work`,
    linkKinds: { 'Live site': 'Live site', Source: 'Source code', Résumé: 'Résumé' },
  },

  project: {
    status: { Live: 'Live', Complete: 'Complete', 'In progress': 'In progress' },
    builtWith: 'Built with',
    team: 'Team',
    caseStudy: (name: string) => `${name} case study`,
    problem: 'The problem',
    whatWeDid: 'What we did',
    result: 'The result',
    items: {
      inzira: {
        origin: 'Started as Team CHIP’s hackathon project',
        summary:
          'Visitors to Kigali say when they are free and what they enjoy; Inzira plans a route of local experiences that fits the gap and lets them book.',
        built: [
          'Route planner with travel time between stops',
          'Instant booking with a code guests show at the door',
          'Host and admin areas: listings, days off, check-in, earnings',
        ],
        visit: 'Visit Inzira',
        imageAlt: 'Inzira home page: “Kigali, between your meetings” with a form to plan a route.',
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
  },

  contact: {
    eyebrow: 'Contact',
    title: 'Let’s talk.',
    side: 'Tell us what you need in a few lines. We reply within two working days, usually sooner.',
    otherWays: 'Other ways to reach us',
    email: 'Email',
    phone: 'Phone',
    whatsapp: 'WhatsApp',
    basedIn: 'Based in',
  },

  form: {
    requiredBefore: 'Fields marked',
    requiredStar: 'with a star',
    requiredAfter: 'are required.',
    name: 'Your name',
    email: 'Email',
    phone: 'Phone or WhatsApp',
    service: 'What do you need?',
    optional: '(optional)',
    notSure: 'Not sure yet',
    other: 'Something else',
    message: 'Tell us about it',
    placeholder: 'What is the problem, and what would a good result look like?',
    send: 'Send message',
    sending: 'Sending…',
    detailsNote: 'We only use your details to reply to you.',
    sentTitle: 'Message sent.',
    sendAnother: 'Send another message',
    unreachable: 'We couldn’t reach the server.',
    emailInstead: 'Please email us at',
    /** Answers from /api/contact, by code. */
    codes: {
      SENT: 'Thanks! We’ll reply within two working days.',
      INVALID_JSON: 'Something went wrong with the form. Please try again.',
      VALIDATION_ERROR: 'Please check the highlighted fields.',
      METHOD_NOT_ALLOWED: 'Something went wrong with the form. Please try again.',
      PAYLOAD_TOO_LARGE: 'Your message is too long.',
      UNSUPPORTED_MEDIA_TYPE: 'Something went wrong with the form. Please try again.',
      RATE_LIMITED: 'Too many messages from your network. Please try again later.',
      EMAIL_FAILED: 'We couldn’t send your message right now.',
      NOT_CONFIGURED: 'The contact form isn’t available right now.',
      SERVER_ERROR: 'Something went wrong on our side.',
    },
    /**
     * The form rules (src/lib/contact-schema.ts) are shared with the server and write
     * English; each English message is shown through this table.
     */
    errors: {
      'Enter your name.': 'Enter your name.',
      'Enter your name (at least 2 characters).': 'Enter your name (at least 2 characters).',
      'Keep your name under 100 characters.': 'Keep your name under 100 characters.',
      'Enter your email address.': 'Enter your email address.',
      'This email address is too long.': 'This email address is too long.',
      'Enter a valid email address.': 'Enter a valid email address.',
      'Enter a valid phone number.': 'Enter a valid phone number.',
      'Keep the phone number under 30 characters.': 'Keep the phone number under 30 characters.',
      'Use only digits, spaces and + - ( ).': 'Use only digits, spaces and + - ( ).',
      'Choose a service from the list.': 'Choose a service from the list.',
      'Write a message.': 'Write a message.',
      'Tell us a little more (at least 10 characters).': 'Tell us a little more (at least 10 characters).',
      'Keep your message under 5,000 characters.': 'Keep your message under 5,000 characters.',
    } as Record<string, string>,
  },

  notFound: {
    eyebrow: 'Error 404',
    headline: ['Page not', 'found.'],
    text: 'The page you’re looking for has moved or never existed. These are good places to continue.',
    home: 'Back to home',
    work: 'See our work',
    contact: 'Contact us',
  },

  privacy: {
    eyebrow: 'Privacy',
    title: 'Privacy policy.',
    updated: 'Last updated: 23 December 2026. In short: we only use what you send us to reply to you.',
    formTitle: 'The contact form',
    form: (email: string) =>
      `When you send the form, your name, email, optional phone number, the service you chose and your message are sent to our team inbox (${email}) by our email provider, Resend. The website also keeps a copy in our database, hosted by Neon, so the team can see and answer every message in one place. Only our team can open it, with a password. We keep messages only as long as we need them to talk with you, then delete them.`,
    statsTitle: 'Visit statistics',
    stats:
      'We count page visits with Vercel Web Analytics to see which pages are useful. It uses no cookies, and the counts are not tied to you or your IP address: it records things like the page, the referring site, the country, the browser and the type of device, and forgets each visit’s session after 24 hours. It cannot follow you across other websites.',
    notTitle: 'What we do not do',
    not: 'We do not sell or share your details, add you to a mailing list, or use any cookies. Your light or dark mode and language choices are saved only in your own browser. The site loads its fonts from Google Fonts, which sees your IP address like any website you visit.',
    choicesTitle: 'Your choices',
    choices: 'To see, correct or delete what you sent us, email',
  },

  footer: {
    eyebrow: 'Have a problem worth solving?',
    big: 'Let’s talk about what you need.',
    blurb: 'A growing technology team in Rwanda, using software and IT to solve practical problems.',
    explore: 'Explore',
    services: 'Services',
    contact: 'Contact',
    rights: (year: number, company: string) => `© ${year} ${company}. All rights reserved.`,
  },
}

export type Dict = typeof en
