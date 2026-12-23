import { expect, test } from '@playwright/test'

test.describe('light and dark mode', () => {
  test('follows the device until the visitor chooses', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' })
    await page.goto('/')
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
    await page.emulateMedia({ colorScheme: 'light' })
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
  })

  test('the switch changes the colours and is remembered on the next visit', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'light' })
    await page.goto('/about')
    const background = () => page.evaluate(() => getComputedStyle(document.body).backgroundColor)
    const light = await background()

    await page.getByRole('button', { name: 'Switch to dark mode' }).click()
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
    await expect(page.getByRole('button', { name: 'Switch to light mode' })).toBeVisible()
    expect(await background()).not.toBe(light)
    await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute('content', '#0b1322')

    // The choice beats the device setting, also after a reload
    await page.reload()
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')

    await page.getByRole('button', { name: 'Switch to light mode' }).click()
    await page.reload()
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
  })

  test('the page never paints in the wrong theme first', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' })
    // Read the theme as soon as the HTML is parsed, before the app's own code runs.
    await page.goto('/', { waitUntil: 'commit' })
    await page.waitForFunction(() => document.documentElement.dataset.theme !== undefined)
    expect(await page.evaluate(() => document.documentElement.dataset.theme)).toBe('dark')
  })
})
