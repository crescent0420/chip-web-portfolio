# CHIP Solutions website: API design (Step 3)

The site has **one** server endpoint: the contact form. Everything else is static pages
built by Vite. There is no database (Step 2 is not needed, see `docs/requirements.md` §8).

## 1. Where it runs

| Part | File (made in Step 4) | Runs on |
| --- | --- | --- |
| Endpoint | `frontend/api/contact.ts` | Vercel serverless function (Node.js). Vercel's project root is `frontend/`, so the `api/` folder must sit inside it. |
| Input rules | `frontend/src/lib/contact-schema.ts` | Shared by the form (browser) and the function (server), so both check exactly the same rules. |
| Rate limiter | `frontend/src/lib/rate-limit.ts` | Inside the function. |
| Email | Resend HTTP API | Resend's servers send the email to the team inbox. |

```text
Visitor's browser ──POST /api/contact──▶ Vercel function ──HTTPS──▶ Resend ──email──▶ CHIP team inbox
        ▲                                     │
        └──────── JSON answer ◀───────────────┘
```

**New dependencies (Step 4):**
- `resend`, the official client for Resend's API. It could be replaced by a plain `fetch` call,
  but the client gives typed errors and is what Resend documents.
- `zod`, a small validation library (about 15 KB compressed in the browser). It lets the form and
  the server share one list of rules instead of two copies that can drift apart. The Portfolio
  site uses it the same way, so the code is familiar.

## 2. Request

```http
POST /api/contact
Content-Type: application/json
```

```json
{
  "name": "Aline Uwase",
  "email": "aline@example.com",
  "phone": "+250 788 000 000",
  "service": "web-development",
  "message": "We need a website for our cooperative...",
  "website": ""
}
```

| Field | Required | Rule |
| --- | --- | --- |
| `name` | yes | 2–100 characters after trimming spaces. |
| `email` | yes | A valid email address, at most 254 characters. |
| `phone` | no | At most 30 characters: digits, spaces, `+`, `-`, `(`, `)`. Empty is allowed. |
| `service` | no | One of the ids in `src/data/services.ts` (for example `web-development`) or `other`. Empty means "not sure". |
| `message` | yes | 10–5,000 characters after trimming spaces. |
| `website` | no | **Honeypot.** Hidden from people (off-screen, `tabindex="-1"`, `autocomplete="off"`). Real visitors leave it empty; simple spam bots fill every field. |

Other limits:
- Body larger than **16 KB** is refused before it is read as JSON.
- Unknown extra fields are ignored.

## 3. Responses

Every answer is JSON with the same shape (an "envelope"), so the page handles all cases in one place:

```json
{ "success": true, "code": "SENT", "message": "Thanks! We'll reply within two working days." }
```

```json
{
  "success": false,
  "code": "VALIDATION_ERROR",
  "message": "Please check the highlighted fields.",
  "errors": { "email": "Enter a valid email address.", "message": "Tell us a little more (at least 10 characters)." }
}
```

`errors` only appears with `VALIDATION_ERROR`: one message per field that failed.

| HTTP | `code` | When | What the page shows |
| --- | --- | --- | --- |
| 200 | `SENT` | Email handed to Resend, or saved for the admin inbox, or both (see [admin.md](admin.md) section 5). Also returned when the honeypot is filled, but nothing is sent (so bots learn nothing). | Success message, form cleared. |
| 400 | `INVALID_JSON` | Body is not valid JSON. | General error. |
| 400 | `VALIDATION_ERROR` | A field breaks a rule in §2. | Error under each field. |
| 405 | `METHOD_NOT_ALLOWED` | Any method other than POST. Header `Allow: POST`. | (not reachable from the form) |
| 413 | `PAYLOAD_TOO_LARGE` | Body over 16 KB. | "Your message is too long." |
| 415 | `UNSUPPORTED_MEDIA_TYPE` | `Content-Type` is not `application/json`. | (not reachable from the form) |
| 429 | `RATE_LIMITED` | More than 5 messages in one hour from the same IP. Header `Retry-After` (seconds). | "Too many messages, try again later" + the team email. |
| 502 | `EMAIL_FAILED` | Resend refused or could not be reached, and the message could not be saved either. | "Could not send" + the team email as a fallback. |
| 503 | `NOT_CONFIGURED` | No way to deliver: `RESEND_API_KEY` or `CONTACT_TO_EMAIL` is missing and no database is connected. | Same fallback as 502. |
| 500 | `SERVER_ERROR` | Anything unexpected. | Same fallback as 502. |

## 4. The email the team receives

- **To:** `CONTACT_TO_EMAIL` (the new CHIP inbox).
- **From:** `CONTACT_FROM_EMAIL`, or `CHIP Solutions website <onboarding@resend.dev>` when it is not set.
- **Reply-To:** the visitor's email, so pressing Reply answers them directly.
- **Subject:** `New enquiry: <service title or "General"> from <name>`, cut to one line
  (line breaks removed, so nobody can inject extra email headers).
- **Body:** plain text with name, email, phone, service, message, and the time in Kigali.
  Plain text means no HTML from the visitor is ever rendered in the inbox.

> **Important for Step 7.** With Resend's free test sender (`onboarding@resend.dev`), Resend only
> delivers to the email address that owns the Resend account. So the Resend account should be
> created **with the new CHIP email itself**. Sending to other addresses later needs a verified
> domain (for example `chip.rw`).

### 4a. The visitor's receipt (added after Step 7)

Once the team has its own sender (`CONTACT_FROM_EMAIL` set, domain verified in Resend), the visitor
also gets a short "we received your message" email, sent **after** the team's email succeeded.

- **To:** the visitor. **Reply-To:** the team inbox. **From:** `CONTACT_FROM_EMAIL`.
- **Body:** a fixed text. It repeats nothing the visitor typed, not even the name: anyone can type
  someone else's address into the form, and this way the form can never deliver a stranger's
  words to them.
- If the receipt fails, the answer is still `200 SENT` (the team has the message); the log says
  `receipt_failed:<error name>`.
- Off with the test sender (Resend would refuse it) and when `CONTACT_RECEIPT=off`.

## 5. Environment variables

| Name | Required | Where | Notes |
| --- | --- | --- | --- |
| `RESEND_API_KEY` | yes | Vercel, Production + Preview, type **Sensitive** | Created by the team in Resend. Never committed, never pasted in chat. |
| `CONTACT_TO_EMAIL` | yes | Vercel, Production + Preview | The new CHIP inbox. |
| `CONTACT_FROM_EMAIL` | no | Vercel | Only after a domain is verified in Resend. Turns on the receipt (4a). |
| `CONTACT_RECEIPT` | no | Vercel | `off` stops the receipt. |

`frontend/.env.example` (Step 4) lists these names with empty values.

## 6. Security and privacy

- **No storage.** The message goes straight into the email; nothing is saved on the site.
- **Logs** record only the result `code`, and Resend's error type when sending fails. They never
  contain the visitor's name, email, phone or message.
- **Rate limit:** 5 per hour per IP, counted in the function's memory. Vercel can run several copies
  of the function, and each copy has its own count, so this is a speed bump, not a wall.
  The IP comes from the `x-real-ip` header that Vercel sets itself (a visitor cannot fake it,
  unlike the first value of `x-forwarded-for`).
- **Honeypot** as in §2.
- The API key is only read on the server; nothing secret is sent to the browser.

## 7. Routing note for Step 5

The site is a single-page app, so `frontend/vercel.json` will send every path to `index.html`
(this fixes the 404 on refresh). That rule must **skip `/api/`**, or the contact endpoint would
return the web page instead of running the function:

```json
{ "rewrites": [{ "source": "/((?!api/).*)", "destination": "/index.html" }] }
```

## 8. How Step 4 is tested

Unit tests (Vitest) call the function directly with fake requests and a fake Resend client, and
check every row of the table in §3, the honeypot, the subject line clean-up, and that logs
never contain the message. No real emails are sent by tests.
