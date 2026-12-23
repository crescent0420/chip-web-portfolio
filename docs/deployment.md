# Step 7: Deployment

How the CHIP Solutions website gets from GitHub to the internet, and what to do when something
goes wrong.

**Live site:** https://chip-solutions.vercel.app

## 1. The big picture

```
GitHub (main) ──push/merge──▶ Vercel builds frontend/ ──▶ chip-solutions.vercel.app
                                   │
                                   ├─ dist/ (the pages)      served from Vercel's CDN
                                   └─ api/contact.ts         a serverless function ──▶ Resend ──▶ team inbox
```

- There is **no server to run and no database**. Vercel serves the built pages and runs one small
  function, `/api/contact`, only when someone sends the contact form.
- Every **merge to `main`** becomes the live site by itself (Production).
- Every **pull request** gets its own Preview address, posted on the PR by the Vercel bot.
  Use it to look at a change before merging.
- GitHub Actions (`.github/workflows/ci.yml`) tests every pull request first, see the README.

## 2. Vercel project settings

Vercel → team *ishimwe-crescents-projects* → project **chip-web-portfolio** → Settings.

| Setting | Value | Why |
| --- | --- | --- |
| Root Directory | `frontend` | The app and `api/` live there, not at the repo root |
| Framework Preset | Vite | Build command `npm run build`, output folder `dist` |
| Domain | `chip-solutions.vercel.app` | The public address |
| `frontend/vercel.json` | sends every path except `/api/...` to `index.html` | So links like `/about` work when opened directly or refreshed |

## 3. Environment variables (the contact form's settings)

Vercel → Settings → Environment Variables. They are **never** in the code; `frontend/.env.example`
only lists their names.

| Name | Type | Environments | Value |
| --- | --- | --- | --- |
| `RESEND_API_KEY` | Sensitive | Production + Preview | The Resend API key (only the team adds it) |
| `CONTACT_TO_EMAIL` | Plain | Production + Preview | `chipsolutions4@gmail.com` |
| `CONTACT_FROM_EMAIL` | Plain | optional | Only after a domain is verified in Resend, e.g. `CHIP Solutions <hello@your-domain>` |
| `CONTACT_RECEIPT` | Plain | optional | `off` stops the visitor's "we got your message" email |
| `DATABASE_URL` | added by Vercel | Production | Set by itself when the Neon database is connected (Storage tab). Turns on saving messages for the admin inbox |
| `ADMIN_PASSWORD` | Sensitive | Production | The admin inbox password, at least 12 characters (only the team adds it) |

Important rules:

- A variable is read when a deployment is **built**. After adding or changing one, a new
  deployment is needed: merge something, or in Deployments open the **newest** deployment →
  Redeploy.
- Without `CONTACT_FROM_EMAIL` the email comes from `onboarding@resend.dev`. Resend only lets that
  test sender write to the email address the Resend account was created with, so
  `CONTACT_TO_EMAIL` must stay that same address until the team verifies its own domain.
- **Visitor receipt.** When `CONTACT_FROM_EMAIL` is set, the visitor also gets a short
  "we got your message" email (it repeats nothing they typed, so nobody can use the form to send
  their own text to a stranger). It stays off with the test sender, because Resend would refuse to
  deliver it. If it fails, the visitor still sees "Message sent" (the team has the message) and the
  log shows `receipt_failed`.
- **Admin inbox.** How to set up the database and password, and how the login works:
  [admin.md](admin.md).
- If the key is missing (and no database is connected) the form answers "not available right now" (code `NOT_CONFIGURED`, 503)
  instead of pretending to send.

## 4. Checking a deployment

After each merge (takes about a minute):

1. Vercel → Deployments: the top row should say **Ready** and **Production**, with the commit
   from `main`.
2. Open the live site and look at the change.
3. For contact-form changes: send one real message from the live Contact page and check that it
   arrives in the team inbox (it may land in the Updates or Spam tab the first time).

## 5. When something goes wrong

| What you see | Cause | Fix |
| --- | --- | --- |
| Live site shows old content after a merge | An older deployment was redeployed or rolled back to, so Vercel stopped moving Production forward automatically (happened once, on 23 Dec 2026) | Deployments → newest `main` deployment → ⋯ → **Promote** |
| Form says "not available right now" | `RESEND_API_KEY` or `CONTACT_TO_EMAIL` missing in that environment | Add it (section 3), then redeploy the newest deployment |
| Form says "could not be sent" | Resend refused the email (wrong key, daily limit reached, or the sender rule in section 3) | Vercel → Logs, filter `/api/contact`; Resend dashboard → Emails/Logs |
| "Too many messages" | More than 5 messages in an hour from one address | Wait an hour; it is the spam protection |
| A page gives 404 when refreshed | `frontend/vercel.json` was removed or broken | Restore it |
| Build fails | A test, type error or lint error | Run the commands in the README locally; the PR's CI shows the same error |

**Going back to an earlier version:** Deployments → pick an older Ready production deployment →
⋯ → Instant Rollback. Afterwards, promote the newest deployment again when the fix is merged
(see the first row of the table).

## 6. What it costs

Everything runs on free plans: Vercel Hobby (pages + the function) and Resend's free plan. Both
have monthly limits that are far above what a small team website uses; check the Usage pages
in Vercel and Resend if the site ever becomes busy.
