import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

const pages = [
  { path: '/', heading: /Practical technology/, title: 'CHIP Solutions — Practical technology for real problems' },
  { path: '/work', heading: 'Our projects.', title: 'Work — CHIP Solutions' },
  { path: '/services', heading: 'What we do.', title: 'Services — CHIP Solutions' },
  { path: '/about', heading: 'Who we are.', title: 'About — CHIP Solutions' },
  { path: '/contact', heading: 'Let’s talk.', title: 'Contact — CHIP Solutions' },
  { path: '/privacy', heading: 'Privacy policy.', title: 'Privacy — CHIP Solutions' },
]

test.describe('every page', () => {
  for (const page of pages) {
    test(`${page.path} loads with its title, one h1 and no errors`, async ({ page: p }) => {
      const errors: string[] = []
      p.on('pageerror', (e) => errors.push(e.message))
      p.on('console', (m) => m.type() === 'error' && errors.push(m.text()))

      await p.goto(page.path)
      await expect(p).toHaveTitle(page.title)
      await expect(p.getByRole('heading', { level: 1 })).toHaveCount(1)
      await expect(p.getByRole('heading', { level: 1 })).toContainText(page.heading)
      expect(errors).toEqual([])
    })

    for (const colorScheme of ['light', 'dark'] as const) {
      test(`${page.path} passes WCAG 2.1 AA checks (axe) in ${colorScheme} mode`, async ({ page: p }) => {
        await p.emulateMedia({ reducedMotion: 'reduce', colorScheme })
        await p.goto(page.path)
        await expect(p.locator('html')).toHaveAttribute('data-theme', colorScheme)
        const results = await new AxeBuilder({ page: p }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze()
        expect(results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`)).toEqual([])
      })
    }
  }

  test('no placeholder text is left anywhere', async ({ page }) => {
    for (const { path } of pages) {
      await page.goto(path)
      const text = await page.locator('body').innerText()
      expect(text, path).not.toMatch(/\[City\]|\[TODO\]|chip\.example|next build step|Coming next|lorem ipsum/i)
    }
  })

  test('unknown paths show the 404 page with a way back', async ({ page }) => {
    await page.goto('/this-does-not-exist')
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Page not found')
    await page.getByRole('link', { name: /Back to home/ }).click()
    await expect(page).toHaveURL('/')
  })

  test('headline lines are read with spaces between them', async ({ page }) => {
    await page.goto('/')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Practical technology for the problems you actually have.')
  })

  test('the headline stays visible for people who turn off animations', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/')
    await expect(page.getByText('you actually have.')).toBeInViewport()
  })
})

test.describe('content', () => {
  test('home shows the 6 services, the Inzira project and the 4 team members', async ({ page }) => {
    await page.goto('/')
    const services = page.locator('section[aria-labelledby="home-services"]').getByRole('listitem')
    await expect(services).toHaveCount(6)
    await expect(page.getByRole('heading', { name: 'Inzira' })).toBeVisible()
    for (const name of ['Ishimwe Crescent', 'Hategekimana Omar', 'Iradukunda Hirwa Divin', 'Mugwaneza Parfait']) {
      await expect(page.getByText(name, { exact: true }).first()).toBeVisible()
    }
  })

  test('the Inzira card links to the live site in a new tab', async ({ page }) => {
    await page.goto('/work')
    const link = page.getByRole('link', { name: /Visit Inzira/ })
    await expect(link).toHaveAttribute('href', 'https://inzira-6z8q.onrender.com')
    await expect(link).toHaveAttribute('target', '_blank')
    await expect(link).toHaveAttribute('rel', /noopener/)
    const img = page.getByRole('img', { name: /Inzira home page/ })
    await img.scrollIntoViewIfNeeded()
    await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0)
  })

  test('Inzira has a full case study on the Work page only', async ({ page }) => {
    await page.goto('/work')
    const study = page.getByRole('region', { name: 'Inzira case study' })
    for (const heading of ['The problem', 'What we did', 'The result']) {
      await expect(study.getByRole('heading', { name: heading })).toBeVisible()
    }
    await page.goto('/')
    await expect(page.getByRole('region', { name: 'Inzira case study' })).toHaveCount(0)
  })

  test('“Our own work” lists each member’s projects with links as proof', async ({ page }) => {
    await page.goto('/work')
    const crescent = page.getByRole('region', { name: 'Ishimwe Crescent’s work' })
    await expect(crescent.getByRole('link', { name: /Portfolio/ })).toHaveAttribute('href', 'https://v0-ishimwe-crescent.vercel.app')
    await expect(crescent.getByRole('link', { name: /Simba Supermarket/ })).toHaveAttribute('href', 'https://simba-supermarket-sepia.vercel.app')
    await expect(crescent.getByRole('link', { name: /ACMS/ })).toHaveAttribute('href', 'https://acms-028j.onrender.com')
    await expect(crescent.getByRole('link', { name: /Gana/ })).toHaveAttribute('href', 'https://gana-kigali.onrender.com')
    await expect(crescent.getByRole('link', { name: /CampusCart/ })).toHaveAttribute('href', 'https://campuscart-ur.vercel.app')
    const parfait = page.getByRole('region', { name: 'Mugwaneza Parfait’s work' })
    await expect(parfait.getByRole('link', { name: /Portfolio/ })).toHaveAttribute('href', 'https://mugwaneza-parfait-portfolio.vercel.app/')
    await expect(parfait.getByRole('listitem')).toContainText(['Akazi', 'Eagles Apartment', 'Ishurio'])
    await expect(parfait.getByRole('link', { name: /Akazi/ })).toHaveAttribute('href', 'https://akazi.co.rw')
    const divin = page.getByRole('region', { name: 'Iradukunda Hirwa Divin’s work' })
    await expect(divin.getByRole('link', { name: /Distributed SSH Blocklist/ })).toHaveAttribute('href', /Hirwa_Divin_Resume\.pdf$/)
    await expect(divin.getByText('Hack The Box Academy')).toBeVisible()
    // Omar has not listed any work yet, so he gets no empty block
    await expect(page.getByRole('region', { name: /Hategekimana Omar/ })).toHaveCount(0)
  })

  test('About shows a card per member, each with a photo', async ({ page }) => {
    await page.goto('/about')
    for (const name of ['Ishimwe Crescent', 'Hategekimana Omar', 'Iradukunda Hirwa Divin', 'Mugwaneza Parfait']) {
      const photo = page.getByRole('img', { name: `Photo of ${name}` })
      await expect(photo).toBeVisible()
      // The picture really loaded (a broken image has no natural width).
      expect(await photo.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0)
    }
    await expect(page.getByText('Software Developer', { exact: true })).toBeVisible()
    await expect(page.getByRole('link', { name: /LinkedIn/ })).toHaveCount(3)
    // C.H.I.P order
    await expect(page.locator('section[aria-labelledby="team-heading"]').getByRole('heading', { level: 3 })).toHaveText([
      'Ishimwe Crescent',
      'Hategekimana Omar',
      'Iradukunda Hirwa Divin',
      'Mugwaneza Parfait',
    ])
  })

  test('a service link opens the Services page at that service', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('link', { name: /Database & data solutions/ }).first().click()
    await expect(page).toHaveURL('/services#data-solutions')
    await expect(page.locator('#data-solutions')).toBeInViewport()
  })

  test('the footer shows the team email, both phone numbers and Kigali', async ({ page }) => {
    await page.goto('/')
    const footer = page.getByRole('contentinfo')
    await expect(footer.getByRole('link', { name: 'chipsolutions4@gmail.com' }).first()).toHaveAttribute('href', 'mailto:chipsolutions4@gmail.com')
    await expect(footer.getByRole('link', { name: '+250 785 612 438', exact: true })).toHaveAttribute('href', 'tel:+250785612438')
    await expect(footer.getByRole('link', { name: '+250 795 595 077', exact: true })).toHaveAttribute('href', 'tel:+250795595077')
    await expect(footer.getByRole('link', { name: /^WhatsApp \+250 795 595 077/ })).toHaveAttribute('href', 'https://wa.me/250795595077')
    await expect(footer.getByText('Kigali, Rwanda')).toBeVisible()
  })

  test('the contact page lists both phone numbers as call and WhatsApp links', async ({ page }) => {
    await page.goto('/contact')
    const side = page.getByRole('complementary')
    await expect(side.getByRole('link', { name: '+250 785 612 438', exact: true })).toHaveAttribute('href', 'tel:+250785612438')
    await expect(side.getByRole('link', { name: '+250 795 595 077', exact: true })).toHaveAttribute('href', 'tel:+250795595077')
    await expect(side.getByRole('link', { name: /^WhatsApp \+250 785 612 438/ })).toHaveAttribute('href', 'https://wa.me/250785612438')
    await expect(side.getByRole('link', { name: /^WhatsApp \+250 795 595 077/ })).toHaveAttribute('href', 'https://wa.me/250795595077')
  })
})

test.describe('navigation', () => {
  test('main menu reaches every page', async ({ page, isMobile }) => {
    await page.goto('/')
    for (const name of ['Work', 'Services', 'About', 'Contact']) {
      if (isMobile) await page.getByRole('button', { name: 'Open menu' }).click()
      const nav = page.getByRole('navigation', { name: isMobile ? 'Mobile' : 'Main' })
      await nav.getByRole('link', { name, exact: true }).click()
      await expect(page).toHaveURL(`/${name.toLowerCase()}`)
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    }
  })

  test('the phone menu closes with Escape and gives focus back', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'phone only')
    await page.goto('/')
    const button = page.getByRole('button', { name: 'Open menu' })
    await button.click()
    await expect(page.getByRole('navigation', { name: 'Mobile' })).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(page.getByRole('navigation', { name: 'Mobile' })).toBeHidden()
    await expect(button).toBeFocused()
  })

  test('the skip link jumps to the main content', async ({ page, isMobile }) => {
    test.skip(isMobile, 'keyboard test on desktop')
    await page.goto('/')
    await page.keyboard.press('Tab')
    const skip = page.getByRole('link', { name: 'Skip to content' })
    await expect(skip).toBeFocused()
    await page.keyboard.press('Enter')
    await expect(page.locator('#main')).toBeFocused()
  })
})
