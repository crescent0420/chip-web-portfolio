import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { initialLanguage, LANG_KEY, LanguageContext, languages, type Lang } from './index'

/** Holds the visitor's language and keeps <html lang> in step with it. */
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLanguage)

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const setLang = useCallback((next: Lang) => {
    setLangState(next)
    try {
      localStorage.setItem(LANG_KEY, next)
    } catch {
      // Not saved; the switch still works for this visit.
    }
  }, [])

  const value = useMemo(() => ({ lang, t: languages[lang], setLang }), [lang, setLang])
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
