import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { configuredSocialLinks, site, telHref, whatsappHref } from '../config/site'
import { en } from '../i18n/en'
import { projects } from './projects'
import { services } from './services'
import { initials, team } from './team'

const publicFile = (path: string) => fileURLToPath(new URL(`../../public${path}`, import.meta.url))

describe('site content', () => {
  it('has no placeholders in the company details', () => {
    expect(JSON.stringify(site)).not.toMatch(/\[[a-z]|TODO|example/i) // "[City]"-style gaps
    expect(site.email).toMatch(/^[^@\s]+@[^@\s]+\.[a-z]+$/)
    expect(site.url).toMatch(/^https:\/\/[^/]+$/)
  })

  it('has 6 services with unique, link-safe ids', () => {
    expect(services).toHaveLength(6)
    const ids = services.map((s) => s.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const s of services) {
      expect(s.id).toMatch(/^[a-z]+(-[a-z]+)*$/)
      expect(s.examples.length).toBeGreaterThan(0)
    }
  })

  it('lists the four team members in C.H.I.P order, with only https links', () => {
    expect(team.map((m) => m.name)).toEqual([
      'Ishimwe Crescent',
      'Hategekimana Omar',
      'Iradukunda Hirwa Divin',
      'Mugwaneza Parfait',
    ])
    for (const m of team) for (const link of m.links) expect(link.href).toMatch(/^https:\/\//)
    for (const m of team) for (const item of m.work ?? []) if (item.link) expect(item.link.href).toMatch(/^https:\/\//)
  })

  it('only points to photos and pictures that exist', () => {
    for (const m of team) if (m.photo) expect(existsSync(publicFile(m.photo)), m.photo).toBe(true)
    for (const p of projects) if (p.image) expect(existsSync(publicFile(p.image)), p.image).toBe(true)
  })

  it('credits each project to real team members', () => {
    const names = new Set(team.map((m) => m.name))
    for (const p of projects) {
      expect(p.members.length).toBeGreaterThan(0)
      for (const member of p.members) expect(names.has(member), member).toBe(true)
      expect(p.href).toMatch(/^https:\/\//)
    }
  })
})

describe('how we work', () => {
  it('has 4 steps, each with a title and text', () => {
    const steps = en.process
    expect(steps).toHaveLength(4)
    for (const step of steps) for (const value of Object.values(step)) expect(String(value).trim()).not.toBe('')
  })
})

describe('small helpers', () => {
  it('turns a name into avatar initials', () => {
    expect(initials('Mugwaneza Parfait')).toBe('MP')
    expect(initials('Iradukunda Hirwa Divin')).toBe('IH')
    expect(initials('  omar ')).toBe('O')
  })

  it('makes call links from phone numbers written with spaces', () => {
    expect(telHref('+250 785 612 438')).toBe('tel:+250785612438')
    for (const phone of site.phones) expect(telHref(phone)).toMatch(/^tel:\+2507\d{8}$/)
  })

  it('lists only the social links that are set', () => {
    for (const link of configuredSocialLinks()) expect(link.href).toMatch(/^https:\/\//)
    const set = Object.values(site.social).filter(Boolean).length
    expect(configuredSocialLinks()).toHaveLength(set)
  })

  it('builds a WhatsApp link only when a number is set', () => {
    // site is read-only in the app; the test changes it for a moment and puts it back.
    const editable = site as { whatsapp: string | null }
    const saved = editable.whatsapp
    try {
      editable.whatsapp = null
      expect(whatsappHref('Hi')).toBeNull()
      editable.whatsapp = '250788000000'
      expect(whatsappHref()).toBe('https://wa.me/250788000000')
      expect(whatsappHref('Hi there')).toBe('https://wa.me/250788000000?text=Hi%20there')
    } finally {
      editable.whatsapp = saved
    }
  })
})
