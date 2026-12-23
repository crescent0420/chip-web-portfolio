import { describe, expect, it } from 'vitest'
import { contactSchema, fieldErrors, serviceLabel } from './contact-schema'

const valid = { name: 'Aline Uwase', email: 'aline@example.com', message: 'We need a website for our cooperative.' }

function errorsFor(input: unknown) {
  const result = contactSchema.safeParse(input)
  return result.success ? {} : fieldErrors(result.error)
}

describe('contactSchema', () => {
  it('accepts the smallest valid message and fills defaults', () => {
    const result = contactSchema.parse(valid)
    expect(result).toEqual({ ...valid, phone: '', service: '', website: '' })
  })

  it('trims spaces', () => {
    const result = contactSchema.parse({ ...valid, name: '  Aline  ', email: ' aline@example.com ' })
    expect(result.name).toBe('Aline')
    expect(result.email).toBe('aline@example.com')
  })

  it('drops unknown fields', () => {
    expect(contactSchema.parse({ ...valid, admin: true })).not.toHaveProperty('admin')
  })

  it.each([
    ['name', { ...valid, name: 'A' }, 'Enter your name (at least 2 characters).'],
    ['name', { ...valid, name: 'x'.repeat(101) }, 'Keep your name under 100 characters.'],
    ['name', { ...valid, name: 42 }, 'Enter your name.'],
    ['email', { ...valid, email: 'not-an-email' }, 'Enter a valid email address.'],
    ['email', { ...valid, email: `${'a'.repeat(250)}@b.co` }, 'This email address is too long.'],
    ['phone', { ...valid, phone: '0788<script>' }, 'Use only digits, spaces and + - ( ).'],
    ['phone', { ...valid, phone: '1'.repeat(31) }, 'Keep the phone number under 30 characters.'],
    ['service', { ...valid, service: 'hacking' }, 'Choose a service from the list.'],
    ['message', { ...valid, message: 'hi' }, 'Tell us a little more (at least 10 characters).'],
    ['message', { ...valid, message: 'x'.repeat(5001) }, 'Keep your message under 5,000 characters.'],
  ])('rejects a bad %s', (field, input, message) => {
    expect(errorsFor(input)[field]).toBe(message)
  })

  it('reports every missing required field at once', () => {
    expect(Object.keys(errorsFor({}))).toEqual(['name', 'email', 'message'])
  })

  it('accepts real phone formats and every listed service', () => {
    for (const phone of ['+250 788 000 000', '(078) 800-0000', '']) {
      expect(contactSchema.safeParse({ ...valid, phone }).success).toBe(true)
    }
    for (const service of ['it-support', 'web-development', 'consulting', 'other', '']) {
      expect(contactSchema.safeParse({ ...valid, service }).success).toBe(true)
    }
  })
})

describe('serviceLabel', () => {
  it('turns ids into titles', () => {
    expect(serviceLabel('web-development')).toBe('Web development')
    expect(serviceLabel('other')).toBe('Other')
    expect(serviceLabel('')).toBe('General')
  })
})
