import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { langCodes, languages, pickLanguage } from './index'

const codes = ['SENT', 'INVALID_JSON', 'VALIDATION_ERROR', 'METHOD_NOT_ALLOWED', 'PAYLOAD_TOO_LARGE',
  'UNSUPPORTED_MEDIA_TYPE', 'RATE_LIMITED', 'EMAIL_FAILED', 'NOT_CONFIGURED', 'SERVER_ERROR']

/** The same keys at every level, and lists of the same length, as English. */
function shape(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(shape)
  if (typeof value === 'function') return 'fn'
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).sort(([a], [b]) => a.localeCompare(b)).map(([k, v]) => [k, shape(v)]))
  }
  return typeof value
}

describe('translations', () => {
  it('has English, French and Kinyarwanda', () => {
    expect(langCodes).toEqual(['en', 'fr', 'rw'])
  })

  it.each(['fr', 'rw'] as const)('%s has every text English has, and nothing empty', (lang) => {
    expect(shape(languages[lang])).toEqual(shape(languages.en))
    const empty: string[] = []
    const walk = (v: unknown, path: string) => {
      if (typeof v === 'string' && v.trim() === '') empty.push(path)
      else if (v && typeof v === 'object') for (const [k, c] of Object.entries(v)) walk(c, `${path}.${k}`)
    }
    walk(languages[lang], lang)
    expect(empty).toEqual([])
  })

  it('translates every message the form rules can show', () => {
    const source = readFileSync(new URL('../lib/contact-schema.ts', import.meta.url), 'utf8')
    const messages = new Set([...source.matchAll(/'([A-Z][^']*\.)'/g)].map((m) => m[1]))
    expect(messages.size).toBeGreaterThan(10)
    for (const lang of langCodes) {
      for (const message of messages) expect(languages[lang].form.errors[message], `${lang}: ${message}`).toBeTruthy()
    }
  })

  it('has a text for every answer the server can give', () => {
    for (const lang of langCodes) expect(Object.keys(languages[lang].form.codes).sort()).toEqual([...codes].sort())
  })
})

describe('pickLanguage', () => {
  it('keeps the visitor’s own choice first', () => {
    expect(pickLanguage('rw', ['fr-FR'])).toBe('rw')
  })
  it('otherwise follows the browser’s languages in order', () => {
    expect(pickLanguage(null, ['de-DE', 'fr-CA', 'en'])).toBe('fr')
    expect(pickLanguage(null, ['RW'])).toBe('rw')
  })
  it('ignores a saved value it does not know and falls back to English', () => {
    expect(pickLanguage('xx', ['de'])).toBe('en')
    expect(pickLanguage(null, [])).toBe('en')
  })
})
