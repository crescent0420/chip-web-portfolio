# CHIP Solutions website: requirements (Step 1)

Status: draft for review. Decisions already made by Crescent are marked **Decided**.
Open questions are at the end and are marked **Q**.

## 1. What the site is for

CHIP Solutions is a team of four in Rwanda that offers IT support, web and mobile
development, custom software, data work and IT consulting. The website has three jobs:

1. Explain clearly what the team does and who it is for.
2. Prove the team can deliver, by showing the projects the members built together.
3. Make it easy for a possible client to get in touch.

## 2. Where we start from

- The code is in `frontend/`: Vite 8, React 19, React Router 8, Tailwind CSS 4, TypeScript.
  The design is adapted from Freeframe's MIT "Agency" template (credited in `THIRD_PARTY_NOTICES.md`).
- Live at **https://chip-solutions.vercel.app** (Vercel project `chip-web-portfolio`).
  The repo's About link points to `chip-web-portfolio.vercel.app`, which does not exist.
- Only the home page hero and the services strip are built. The other pages are placeholders,
  and the live site shows placeholder text such as "[City], Rwanda".
- Opening any page other than `/` directly (or refreshing it) gives a Vercel 404, because
  the server is not told to send every path to the React app.

## 3. The team (**Decided**)

| Name | Role on the site | Personal portfolio |
| --- | --- | --- |
| Mugwaneza Parfait | Q1 | Q1 |
| Ishimwe Crescent | Q1 | https://v0-ishimwe-crescent.vercel.app |
| Iradukunda Divin | Q1 | Q1 |
| Hategekimana Omar | Q1 | Q1 |

Each member gets a card (name, role, short line, optional photo, link to their own
portfolio and GitHub/LinkedIn). A link or photo that is not provided is simply not shown;
no fake links or stock photos of people.

## 4. Pages

| Page | Path | What it shows |
| --- | --- | --- |
| Home | `/` | Hero (exists), services strip (exists), 3 featured team projects, short "meet the team" row, how we work (3-4 steps), contact call-to-action. The "Coming next" text is removed. |
| Work | `/work` | **Decided:** the team's collaborative projects, listed separately from personal work. Each card: name, one-line problem, what we built, tech, which members worked on it, status (Live / Complete / In progress), links (live site, code) when public. Below it, a "Our own work" strip that links to each member's personal portfolio. |
| Services | `/services` | The 6 services from `src/data/services.ts`, each with a short description and examples. Each keeps its id so `/services#web-development` links keep working. |
| About | `/about` | Who we are, why "CHIP", the four team cards, how we work. |
| Contact | `/contact` | Contact form (name, email, optional phone, service needed, message), plus the team email and WhatsApp/phone if provided. |
| Privacy | `/privacy` | Short plain-language page: the form data is only emailed to the team and not stored on the site; no tracking cookies. |
| Not found | any other path | Exists already. |

## 5. Contact form (**Decided:** Resend, with a new dedicated team email)

- The form posts to `POST /api/contact`, a Vercel serverless function in this repo
  (no separate backend server, no database).
- The function checks the input, then sends a plain-text email through Resend to the
  team inbox (`CONTACT_TO_EMAIL`), with the visitor's address as reply-to.
- Same protection as the Portfolio site: hidden honeypot field, 5 messages per hour per
  IP (best effort), size limit, messages never written to the logs.
- The API key lives only in Vercel environment variables. The repo gets a `.env.example`
  with empty placeholders.
- Crescent creates the team email and the Resend account; Claude never handles the key.

## 6. Rules for content

- Nothing made up: no fake clients, numbers, testimonials or team photos.
- Values not provided yet are hidden, not shown as placeholders. Before launch,
  `src/config/site.ts` must have no `[TODO]`, `[City]` or `example` values.
- Project text is written from what was actually built and checked against the code.

## 7. Quality requirements

- Accessibility: WCAG 2.1 AA (contrast, keyboard use, screen readers, reduced motion).
  The existing skip link, focus handling and reduced-motion support stay.
- Works on phones first (360 px wide) up to large screens.
- Every page has its own title and description for search engines and link previews.
- Direct links and page refreshes work on every route (Vercel rewrite to `index.html`).
- No known security warnings: update Vite from 8.3.5 (critical dev-server advisory).
- Remove packages that are installed but not used (`lucide-react`), or use them.
- README explains how to run, build, test and edit the content.

## 8. What the 7 steps mean for this project

1. **Requirements:** this document.
2. **Database design:** not needed. There is no database; content lives in TypeScript files.
3. **API design:** `docs/api.md` for `POST /api/contact` (request, responses, error codes).
4. **Backend:** the `api/contact` function, shared validation rules, unit tests.
5. **Frontend:** build the pages in section 4, fill real content, fix the 404-on-refresh, Vite update.
6. **Testing:** unit tests (Vitest), end-to-end and accessibility tests (Playwright + axe), GitHub Actions CI.
7. **Deployment:** Vercel settings and environment variables, test a real message end to end,
   fix the repo's website link.

## 9. Open questions

- **Q1. Team details.** For each member: the role to show (for example "Backend developer"),
  a one-line bio, GitHub/LinkedIn, personal portfolio link, and whether they want a photo.
- **Q2. Team projects.** Which projects did the team build together? For each: name, what it
  does, who worked on it, and whether the code or a live link can be public. (Claude's
  suggestion: Inzira, the hackathon project with Parfait, if the team is happy to show it.
  The Simba, Isango and ACMS projects are Crescent's own, so they belong on Crescent's
  portfolio, which the Work page links to.)
- **Q3. Contact details.** The new team email, city, and optionally a phone/WhatsApp number
  and team social accounts.
- **Q4. Language.** English only for now (suggested), or also French/Kinyarwanda like the Portfolio?
- **Q5. Services text.** `src/data/services.ts` is marked as a draft. Do the 6 services
  match what the team really offers (for example, is hardware repair offered)?
