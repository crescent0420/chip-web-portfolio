# CHIP Solutions website

The website of **CHIP Solutions**, a team of four in Kigali offering IT support, web and mobile
development, custom software, data work and IT consulting.

**Live:** https://chip-solutions.vercel.app

The design is adapted from the MIT-licensed Freeframe "Agency" template, see
[THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## How it is built

| Part | What |
| --- | --- |
| Pages | Vite 8, React 19, React Router 8, Tailwind CSS 4, TypeScript (`frontend/src`) |
| Contact form | One Vercel serverless function, `frontend/api/contact.ts`, that emails the team through Resend. No database. |
| Hosting | Vercel (project root: `frontend/`). Every merge to `main` goes live by itself. |

Design documents: [requirements](docs/requirements.md), [contact API](docs/api.md),
[deployment and troubleshooting](docs/deployment.md).

## Run it on your computer

Needs Node.js 22 or newer.

```bash
cd frontend
npm install
npm run dev        # http://localhost:5173 (the contact form needs Vercel, see below)
```

## Change the content

All text lives in small TypeScript files, so no code changes are needed for content:

| File | What it holds |
| --- | --- |
| `src/config/site.ts` | Company name, email, city, phone numbers (with WhatsApp), social links |
| `src/i18n/en.ts` | Every sentence on the site in English: pages, services, the Inzira case study, "How we work", form messages |
| `src/i18n/fr.ts`, `src/i18n/rw.ts` | The same texts in French and Kinyarwanda |
| `src/data/services.ts` | The order of the services (keep each `id` stable: links use it) |
| `src/data/team.ts` | Team members: role, bio, links, photo (`public/team/`) |
| `src/data/projects.ts` | Team projects: facts like links, year and tech (pictures in `public/work/`) |

A value set to `null` (for example a social link), or an empty `phones` list, is simply not shown. Each phone number can have `whatsapp: true` to add a WhatsApp link.

### Languages

The site speaks English, French and Kinyarwanda (a globe button in the header, next to the light/dark switch, that opens the list of languages).
A first visit follows the browser's language; a choice is remembered in the browser. Page addresses are
the same in every language. Names, roles, bios and project names are not translated.

To change a sentence, change it in all three files. A unit test fails if a language misses a text that
English has, or leaves one empty, so nothing can be forgotten. Emails to the team stay in English.

## Checks and tests

```bash
npm run typecheck   # TypeScript
npm run lint        # oxlint
npm test            # unit tests (Vitest): contact API, admin API, rules, rate limit, content
npm run test:coverage  # the same, with a coverage report (CI fails below 95% of lines)
npm run build       # production build into dist/
npm run test:e2e    # browser tests (Playwright) against the build: run `npm run build` first
```

The browser tests open every page on a desktop and a phone screen, check accessibility with
axe (WCAG 2.1 AA), the menus, the links and the contact form. They replace `/api/contact` with
fake answers, so they never send a real email. The admin inbox tests answer `/api/admin` with the
real admin logic and an in-memory database. The database tests need `TEST_DATABASE_URL` (see
[docs/admin.md](docs/admin.md)). First time only: `npx playwright install chromium`.

GitHub Actions (`.github/workflows/ci.yml`) runs all of the above on every pull request.

## Contact form settings (Vercel → Settings → Environment Variables)

| Name | Value |
| --- | --- |
| `RESEND_API_KEY` | Resend API key (type Secret, Production + Preview) |
| `CONTACT_TO_EMAIL` | The team inbox |
| `CONTACT_FROM_EMAIL` | Optional, only after a domain is verified in Resend. Also turns on the "we got your message" email to visitors |
| `CONTACT_RECEIPT` | Optional: `off` stops that visitor email |
| `DATABASE_URL` | Added by Vercel when the Neon database is connected. Saves every message for the admin inbox |
| `ADMIN_PASSWORD` | Password for the admin inbox at `/admin` (Sensitive, at least 12 characters) |

The team reads all messages at **/admin** (not linked on the site): [docs/admin.md](docs/admin.md).

Never commit real keys; `frontend/.env.example` lists the names. After changing a variable,
the next merge (or a redeploy of the **latest** deployment) picks it up. More in
[docs/deployment.md](docs/deployment.md).
