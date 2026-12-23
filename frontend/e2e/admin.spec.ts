import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'
import { createAdminHandler } from '../src/server/admin-handler.js'
import { memoryStore } from '../src/server/memory-store.js'

/**
 * /api/admin does not exist on the test server, so each test answers it with the REAL
 * admin logic (src/server/admin-handler.ts) and an in-memory database. That way these
 * tests check the page and the login together, cookie included.
 */
const password = 'a long test password'

async function realApi(page: Page, options: { configured?: boolean } = {}) {
  const store = memoryStore()
  const handle = createAdminHandler({ password: options.configured === false ? undefined : password, store, log: () => {} })
  await page.route('**/api/admin/**', async (route) => {
    const request = route.request()
    const response = await handle(
      new Request(request.url(), {
        method: request.method(),
        headers: await request.allHeaders(),
        body: request.postData() ?? undefined,
      }),
    )
    await route.fulfill({
      status: response.status,
      headers: Object.fromEntries(response.headers),
      body: await response.text(),
    })
  })
  const base = { email: 'aline@example.com', phone: '', service: '', website: '' }
  await store.save({ ...base, name: 'Aline Uwase', phone: '+250 788 000 000', service: 'web-development', message: 'We need a website for our cooperative.' }, new Date('2026-12-22T08:00:00Z'))
  await store.save({ ...base, name: 'Eric Habimana', email: 'eric@example.com', message: 'Our office printer stopped working.\nCan you come this week?' }, new Date('2026-12-23T09:30:00Z'))
  return store
}

async function noAxeProblems(page: Page) {
  const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze()
  expect(results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`)).toEqual([])
}

async function logIn(page: Page, withPassword = password) {
  await page.getByLabel('Admin password').fill(withPassword)
  await page.getByRole('button', { name: 'Log in' }).click()
}

test('asks for the password, refuses a wrong one, then shows the open messages', async ({ page }) => {
  await realApi(page)
  await page.goto('/admin')
  await expect(page.getByRole('heading', { name: 'Team inbox' })).toBeVisible()
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow')
  await noAxeProblems(page)

  await logIn(page, 'a wrong password!')
  await expect(page.getByRole('alert')).toHaveText('That password is not right.')

  await logIn(page)
  await expect(page.getByRole('heading', { name: 'Inbox', exact: true })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Open (2)' })).toHaveAttribute('aria-pressed', 'true')
  const names = page.getByRole('article').getByRole('heading')
  await expect(names).toHaveText(['Eric Habimana', 'Aline Uwase']) // newest first

  const aline = page.getByRole('article', { name: 'Aline Uwase' })
  await expect(aline).toContainText('Web development')
  await expect(aline).toContainText('22 Dec 2026, 10:00 (Kigali)')
  await expect(aline.getByRole('link', { name: 'aline@example.com' })).toHaveAttribute('href', /^mailto:aline@example\.com\?subject=/)
  await expect(aline.getByRole('link', { name: '+250 788 000 000', exact: true })).toHaveAttribute('href', 'tel:+250788000000')
  await expect(page.getByRole('article', { name: 'Eric Habimana' })).toContainText('General')
  await noAxeProblems(page)
})

test('marks a message handled, moves it back, and deletes one', async ({ page }) => {
  const store = await realApi(page)
  await page.goto('/admin')
  await logIn(page)

  await page.getByRole('button', { name: 'Mark as handled: Aline Uwase' }).click()
  await expect(page.getByRole('status')).toHaveText('Marked the message from Aline Uwase as handled.')
  await expect(page.getByRole('article')).toHaveCount(1)
  await expect(page.getByRole('button', { name: 'Handled (1)' })).toBeVisible()
  expect(store.messages.find((m) => m.name === 'Aline Uwase')?.handledAt).not.toBeNull()

  await page.getByRole('button', { name: 'Handled (1)' }).click()
  await expect(page.getByRole('article', { name: 'Aline Uwase' })).toContainText('handled')
  await page.getByRole('button', { name: 'Move back to open: Aline Uwase' }).click()
  await expect(page.getByText('No messages here yet.')).toBeVisible()
  await expect(page.getByRole('button', { name: 'Open (2)' })).toBeVisible()

  await page.getByRole('button', { name: 'All (2)' }).click()
  page.once('dialog', (dialog) => dialog.accept())
  await page.getByRole('button', { name: 'Delete: Eric Habimana' }).click()
  await expect(page.getByRole('status')).toHaveText('Deleted the message from Eric Habimana.')
  await expect(page.getByRole('article')).toHaveCount(1)
  expect(store.messages.map((m) => m.name)).toEqual(['Aline Uwase'])
})

test('cancelling the delete question keeps the message', async ({ page }) => {
  const store = await realApi(page)
  await page.goto('/admin')
  await logIn(page)
  page.once('dialog', (dialog) => dialog.dismiss())
  await page.getByRole('button', { name: 'Delete: Eric Habimana' }).click()
  await expect(page.getByRole('article')).toHaveCount(2)
  expect(store.messages).toHaveLength(2)
})

test('stays logged in on reload, and logging out ends it', async ({ page }) => {
  await realApi(page)
  await page.goto('/admin')
  await logIn(page)
  await expect(page.getByRole('heading', { name: 'Inbox', exact: true })).toBeVisible()

  await page.reload()
  await expect(page.getByRole('heading', { name: 'Inbox', exact: true })).toBeVisible()

  await page.getByRole('button', { name: 'Log out' }).click()
  await expect(page.getByRole('alert')).toHaveText('You are logged out.')
  await page.reload()
  await expect(page.getByRole('heading', { name: 'Team inbox' })).toBeVisible()
})

test('says the inbox is switched off when it is not set up', async ({ page }) => {
  await realApi(page, { configured: false })
  await page.goto('/admin')
  await expect(page.getByRole('heading', { name: 'The inbox is switched off.' })).toBeVisible()
})

test('the admin page is not linked from the website', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('a[href="/admin"]')).toHaveCount(0)
})
