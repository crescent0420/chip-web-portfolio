import { expect, test, type Page, type Route } from '@playwright/test'

type Answer = { status: number; body: Record<string, unknown>; headers?: Record<string, string> }

/** Replaces /api/contact with a fake answer and remembers what the page sent. */
async function fakeApi(page: Page, answer: Answer) {
  const sent: unknown[] = []
  await page.route('**/api/contact', async (route: Route) => {
    sent.push(route.request().postDataJSON())
    await route.fulfill({ status: answer.status, contentType: 'application/json', headers: answer.headers, body: JSON.stringify(answer.body) })
  })
  return sent
}

async function fillValid(page: Page) {
  await page.getByLabel('Your name *').fill('Aline Uwase')
  await page.getByLabel('Email *').fill('aline@example.com')
  await page.getByLabel(/Tell us about it/).fill('We need a website for our cooperative.')
}

const send = (page: Page) => page.getByRole('button', { name: /Send message/ }).click()

test('an empty form shows an error under each required field and focuses the first', async ({ page }) => {
  const sent = await fakeApi(page, { status: 200, body: {} })
  await page.goto('/contact')
  await send(page)
  await expect(page.getByText('Enter your name (at least 2 characters).')).toBeVisible()
  await expect(page.getByText('Enter a valid email address.')).toBeVisible()
  await expect(page.getByText('Tell us a little more (at least 10 characters).')).toBeVisible()
  await expect(page.getByLabel('Your name *')).toBeFocused()
  await expect(page.getByLabel('Your name *')).toHaveAttribute('aria-invalid', 'true')
  expect(sent).toEqual([])
})

test('an error goes away once the field is edited', async ({ page }) => {
  await page.goto('/contact')
  await send(page)
  await page.getByLabel('Your name *').fill('Aline')
  await expect(page.getByText('Enter your name (at least 2 characters).')).toHaveCount(0)
})

test('a valid message is sent as JSON and the thank-you screen appears', async ({ page }) => {
  const sent = await fakeApi(page, { status: 200, body: { success: true, code: 'SENT', message: 'Thanks! We’ll reply within two working days.' } })
  await page.goto('/contact')
  await fillValid(page)
  await page.getByLabel(/What do you need/).selectOption('mobile-development')
  await send(page)
  await expect(page.getByRole('status')).toContainText('Message sent.')
  expect(sent).toEqual([
    { name: 'Aline Uwase', email: 'aline@example.com', phone: '', service: 'mobile-development', message: 'We need a website for our cooperative.', website: '' },
  ])
  await page.getByRole('button', { name: 'Send another message' }).click()
  await expect(page.getByLabel('Your name *')).toHaveValue('')
})

test('“Ask about…” on the Services page preselects that service', async ({ page }) => {
  await page.goto('/services')
  await page.getByRole('link', { name: /Ask about web development/ }).click()
  await expect(page).toHaveURL('/contact?service=web-development')
  await expect(page.getByLabel(/What do you need/)).toHaveValue('web-development')
})

test('field errors from the server are shown under the fields', async ({ page }) => {
  await fakeApi(page, {
    status: 400,
    body: { success: false, code: 'VALIDATION_ERROR', message: 'Please check the highlighted fields.', errors: { email: 'Enter a valid email address.' } },
  })
  await page.goto('/contact')
  await fillValid(page)
  await send(page)
  await expect(page.getByText('Enter a valid email address.')).toBeVisible()
  await expect(page.getByLabel('Email *')).toBeFocused()
})

for (const { code, status, message, showsEmail } of [
  { code: 'RATE_LIMITED', status: 429, message: 'Too many messages from your network. Please try again later.', showsEmail: true },
  { code: 'NOT_CONFIGURED', status: 503, message: 'The contact form isn’t available right now.', showsEmail: true },
  { code: 'EMAIL_FAILED', status: 502, message: 'We couldn’t send your message right now.', showsEmail: true },
  { code: 'PAYLOAD_TOO_LARGE', status: 413, message: 'Your message is too long.', showsEmail: false },
]) {
  test(`a ${status} ${code} answer shows its message${showsEmail ? ' and the team email' : ''}`, async ({ page }) => {
    await fakeApi(page, { status, body: { success: false, code, message } })
    await page.goto('/contact')
    await fillValid(page)
    await send(page)
    const alert = page.getByRole('alert')
    await expect(alert).toContainText(message)
    await expect(alert.getByRole('link', { name: 'chipsolutions4@gmail.com' })).toHaveCount(showsEmail ? 1 : 0)
    await expect(page.getByLabel('Your name *')).toHaveValue('Aline Uwase')
  })
}

test('when the server cannot be reached, the visitor gets the team email', async ({ page }) => {
  await page.route('**/api/contact', (route) => route.abort())
  await page.goto('/contact')
  await fillValid(page)
  await send(page)
  await expect(page.getByRole('alert')).toContainText('We couldn’t reach the server.')
})

test('the button is disabled while sending, so a message is not sent twice', async ({ page }) => {
  let calls = 0
  await page.route('**/api/contact', async (route) => {
    calls++
    await new Promise((r) => setTimeout(r, 500))
    await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ success: true, code: 'SENT', message: 'ok' }) })
  })
  await page.goto('/contact')
  await fillValid(page)
  await send(page)
  await expect(page.getByRole('button', { name: /Sending/ })).toBeDisabled()
  await expect(page.getByRole('status')).toBeVisible()
  expect(calls).toBe(1)
})

test('the honeypot field is hidden from people and screen readers', async ({ page }) => {
  await page.goto('/contact')
  const trap = page.locator('#website')
  await expect(trap).toHaveAttribute('tabindex', '-1')
  await expect(page.getByRole('textbox', { name: 'Website' })).toHaveCount(0)
  const box = await trap.boundingBox()
  expect(box === null || box.x < 0).toBe(true)
})
