/**
 * Languages: English (source), French and Kinyarwanda. No library: each language is a
 * typed object (en.ts, fr.ts, rw.ts) and components read it with useT().
 *
 * The visitor's choice is kept in localStorage ('lang'). Without one, the browser's own
 * language list decides, and English is the fallback. Page addresses stay the same in
 * every language.
 */
import { createContext, useContext } from 'react'
import { en, type Dict } from './en'
import { fr } from './fr'
import { rw } from './rw'

export const languages = { en, fr, rw } satisfies Record<string, Dict>
export type Lang = keyof typeof languages
export const langCodes = Object.keys(languages) as Lang[]

/** localStorage key for the visitor's choice. */
export const LANG_KEY = 'lang'

const isLang = (value: unknown): value is Lang => typeof value === 'string' && value in languages

/** Picks the first supported language from the browser's list, e.g. ['fr-FR', 'en'] -> 'fr'. */
export function pickLanguage(saved: string | null, browser: readonly string[]): Lang {
  if (isLang(saved)) return saved
  for (const tag of browser) {
    const base = tag.toLowerCase().split('-')[0]
    if (isLang(base)) return base
  }
  return 'en'
}

/** The language to start with in this browser. */
export function initialLanguage(): Lang {
  let saved: string | null = null
  try {
    saved = localStorage.getItem(LANG_KEY)
  } catch {
    // storage blocked
  }
  return pickLanguage(saved, navigator.languages ?? [navigator.language])
}

export type LanguageState = { lang: Lang; t: Dict; setLang: (lang: Lang) => void }
export const LanguageContext = createContext<LanguageState | null>(null)

export function useLanguage(): LanguageState {
  const state = useContext(LanguageContext)
  if (!state) throw new Error('useLanguage() needs <LanguageProvider> (src/i18n/LanguageProvider.tsx) around the app')
  return state
}

/** The texts in the visitor's language. */
export function useT(): Dict {
  return useLanguage().t
}
