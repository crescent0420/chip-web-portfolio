# Admin inbox (/admin)

The team's inbox for contact form messages. Each message from the form is saved in a Postgres
database (Neon) as well as emailed, and the team reads them at **/admin** after logging in with
one shared password. The page is not linked anywhere on the site, asks search engines not to
list it, and is left out of the visit statistics.

## 1. What it does

- **Open / Handled / All:** messages newest first, with the counts. "Mark as handled" moves a
  message to Handled so two people never answer the same person; "Move back to open" undoes it.
- **Delete:** removes a message for good (after a "are you sure?" question). Use it when someone
  asks us to delete what they sent, as the privacy page promises.
- **Reply:** the email link opens your mail app addressed to the person; phone numbers have a
  call link and a WhatsApp link.
- Shows the newest 200 messages of each list.
- English only: it is a tool for the team, not a page for visitors.

## 2. Setting it up (two steps, once, in Vercel)

1. **Database.** Vercel → the `chip-web-portfolio` project → **Storage** → Create Database →
   **Neon** (free plan) → region **Frankfurt** (closest to Rwanda that Neon offers) → connect it to
   the project for **Production**. Vercel adds `DATABASE_URL` and a few other `DATABASE_*` /
   `PG*` variables by itself. The tables are created automatically on the first message.
2. **Password.** Vercel → Settings → Environment Variables → add `ADMIN_PASSWORD`, type
   **Sensitive**, environment **Production**, at least **12 characters** (a few random words
   works well). Share it with the team privately, never in the code or a group chat.

Then redeploy (merge something, or Deployments → the newest one → Redeploy) and open
`https://chip-solutions.vercel.app/admin`.

Until both are set the page says "The inbox is switched off", and the contact form keeps working
by email exactly as before.

To change the password, change `ADMIN_PASSWORD` and redeploy: everyone who was logged in is logged
out at once.

## 3. How the login works

- The password is only compared on the server (`frontend/src/server/admin-auth.ts`), in a way
  that takes the same time whether it is almost right or totally wrong.
- After the right password, the server sets a cookie `chip_admin` that holds an expiry time and a
  signature made with the password. It lasts **12 hours**. It is `HttpOnly` (page scripts cannot
  read it), `Secure` (HTTPS only), `SameSite=Strict` (other websites cannot make your browser use
  it) and only sent to `/api/admin`.
- **Guessing is slowed down:** after 5 wrong passwords from one address, or 50 from everyone
  together, logins stop for 15 minutes. Wrong attempts are counted in the database (table
  `admin_login_failures`, kept for one day), so this holds across all copies of the function.

## 4. The API

All answers are JSON `{ success, code, ... }` and never cached.

| Call | What it does | Answers |
| --- | --- | --- |
| `POST /api/admin/login` `{ "password": "..." }` | Logs in, sets the cookie | 200 `LOGGED_IN`, 401 `WRONG_PASSWORD`, 429 `TOO_MANY_TRIES`, 400 `BAD_REQUEST` |
| `POST /api/admin/logout` | Clears the cookie | 200 `LOGGED_OUT` |
| `GET /api/admin/messages?filter=open\|handled\|all` | Lists messages + counts | 200 `OK` `{ filter, counts: { open, handled }, messages }` |
| `PATCH /api/admin/messages` `{ "id": 1, "handled": true }` | Marks handled / open | 200 `OK`, 404 `NOT_FOUND` |
| `DELETE /api/admin/messages` `{ "id": 1 }` | Deletes a message | 200 `OK`, 404 `NOT_FOUND` |

Without the cookie the message calls answer 401 `NOT_LOGGED_IN`. Without `DATABASE_URL` or a
long enough `ADMIN_PASSWORD`, every call answers 503 `NOT_CONFIGURED`.

## 5. The database

```sql
contact_messages (
  id          bigint generated always as identity primary key,
  received_at timestamptz not null,
  name, email, phone, service, message  text,
  handled_at  timestamptz            -- null = open
)
admin_login_failures (ip text, at timestamptz)
```

`frontend/src/server/messages.ts` creates the tables (if missing) and holds every query.

**Contact form + database together.** The form saves the message, then emails it. The visitor
sees "Message sent" if **either** worked, because the team will see it in one place or the other;
the log line says `save_failed` or `email_failed` when one of them did not.

## 6. Tests

- `src/server/admin-auth.test.ts`, `admin-handler.test.ts`: login, cookie, limits, every call.
- `src/server/messages.test.ts`: the real SQL against a real Postgres. It needs
  `TEST_DATABASE_URL`; CI starts a Postgres for it. Locally, for example:
  `TEST_DATABASE_URL=postgres://user:pass@localhost:5432/chip_test npm test`
  (without it those tests are reported as skipped).
- `e2e/admin.spec.ts`: the page in a browser, answered by the real admin logic with an
  in-memory database.
