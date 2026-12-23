import { langCodes, languages, useLanguage, type Lang } from '../../i18n'

/**
 * Language picker: a round globe button, like the light/dark switch, with the current
 * language's letters in a small badge. Underneath it is a real <select>, so it works with
 * the keyboard, screen readers and the phone's own picker without extra code. Each choice
 * is written in its own language.
 */
export function LanguageSwitch({ className = '' }: { className?: string }) {
  const { lang, t, setLang } = useLanguage()
  return (
    <label className={`lang-select ${className}`}>
      <svg className="lang-select__globe" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z" />
      </svg>
      <span className="sr-only">{t.lang.switchLabel}</span>
      <span className="lang-select__code" aria-hidden="true">{t.lang.short}</span>
      <select value={lang} title={t.lang.switchLabel} onChange={(event) => setLang(event.target.value as Lang)}>
        {langCodes.map((code) => (
          <option key={code} value={code} lang={code}>
            {languages[code].lang.name}
          </option>
        ))}
      </select>
    </label>
  )
}
