import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'

/** The language dropdown is in the header on wide screens and inside the menu on phones. */
async function chooseLanguage(page: Page, name: string) {
  const dropdown = page.getByRole('combobox', { name: /Language|Langue|Ururimi/ }).locator('visible=true').first()
  if (!(await dropdown.isVisible())) await page.getByRole('button', { name: /menu/i }).first().click()
  await dropdown.selectOption({ label: name })
}

test.describe('languages', () => {
  test('English by default, French and Kinyarwanda on request, remembered after reload', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('html')).toHaveAttribute('lang', 'en')
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Practical technology')

    await chooseLanguage(page, 'Français')
    await expect(page.locator('html')).toHaveAttribute('lang', 'fr')
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Des solutions concrètes')
    await expect(page).toHaveTitle(/CHIP Solutions/)

    await page.reload()
    await expect(page.locator('html')).toHaveAttribute('lang', 'fr')
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Des solutions concrètes')

    await chooseLanguage(page, 'Kinyarwanda')
    await expect(page.locator('html')).toHaveAttribute('lang', 'rw')
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Ikoranabuhanga rifatika')
  })

  test('follows the browser language on a first visit', async ({ browser }) => {
    const context = await browser.newContext({ locale: 'fr-FR' })
    const page = await context.newPage()
    await page.goto('/about')
    await expect(page.locator('html')).toHaveAttribute('lang', 'fr')
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Qui nous sommes')
    await context.close()
  })

  test('form errors are shown in the chosen language', async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('lang', 'fr'))
    await page.goto('/contact')
    await page.getByRole('button', { name: /Envoyer/ }).click()
    await expect(page.getByText('Indiquez votre nom (au moins 2 caractères).')).toBeVisible()
    await expect(page.getByLabel(/Votre nom/)).toBeFocused()
  })

  test('the page addresses stay the same in every language', async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('lang', 'rw'))
    await page.goto('/services#web-development')
    await expect(page.locator('#web-development')).toBeVisible()
  })

  for (const lang of ['fr', 'rw']) {
    test(`pages in ${lang} pass the same accessibility checks`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' })
      await page.addInitScript((l) => localStorage.setItem('lang', l), lang)
      for (const path of ['/', '/work', '/contact']) {
        await page.goto(path)
        await expect(page.locator('html')).toHaveAttribute('lang', lang)
        const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze()
        expect(results.violations.map((v) => `${path} ${v.id}`)).toEqual([])
      }
    })
  }
})
