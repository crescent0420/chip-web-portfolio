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

## 3. The team (**Decided**, answers from 23 Dec 2026)

| Name | Role on the site | One-line bio | Links |
| --- | --- | --- | --- |
| Mugwaneza Parfait | Backend / Full-Stack Developer / IT Support | Not waiting for the future to happen—showing up every day to build it. | [GitHub](https://github.com/Parfai27), [LinkedIn](https://www.linkedin.com/in/mugwaneza-parfait/), [Portfolio](https://mugwaneza-parfait-portfolio.vercel.app/) |
| Ishimwe Crescent | Full-Stack & Mobile Developer *(draft, to approve)* | IT student at the University of Rwanda who turns everyday problems into working web and mobile apps, from Spring Boot APIs to Flutter. *(draft, to approve)* | [GitHub](https://github.com/crescent0420), [Portfolio](https://v0-ishimwe-crescent.vercel.app), LinkedIn (from the portfolio) |
| Iradukunda Hirwa Divin | Cybersecurity Specialist / IT Support | Computer Science student at CCNY focused on Cybersecurity. I break things to help make them safer. | [GitHub](https://github.com/HirwaDivin1), [Résumé](https://github.com/HirwaDivin1/HirwaDivin1/blob/main/Hirwa_Divin_Resume.pdf), LinkedIn coming soon |
| Hategekimana Omar | Comes later | Comes later | Comes later |

Each member gets a card (name, role, short line, optional photo, links). A link or photo
that is not provided is simply not shown; no fake links or stock photos of people.
Until Omar's details arrive, his card shows only his name.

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

## 9. Answers and what is still open

- **Q1. Team details.** Answered for Parfait and Divin (section 3). Crescent's card is a
  draft written by Claude, waiting for Crescent's OK. **Still open:** Omar's details;
  photos (none for now).
- **Q2. Team projects.** **Decided:** Inzira (Team CHIP's hackathon project, now live at
  https://inzira-6z8q.onrender.com) is the first team project. More can be added later.
  Simba, Isango and ACMS are Crescent's own and stay on Crescent's portfolio.
- **Q3. Contact details.** **Decided:** city is Kigali. **Still open:** the team email does not
  exist yet. Until it does, the contact form is not switched on and the site shows no email.
- **Q4. Language.** **Decided:** English only.
- **Q5. Services text.** **Decided:** the 6 services are right; remove the "DRAFT" note in Step 5.
