import { langCodes, languages, useLanguage } from '../../i18n'

/**
 * EN / FR / RW buttons. Each is named "FR, Français": the visible letters first (so voice
 * control users can say what they see), then the language's own name for screen readers.
 */
export function LanguageSwitch({ className = '' }: { className?: string }) {
  const { lang, t, setLang } = useLanguage()
  return (
    <div role="group" aria-label={t.lang.switchLabel} className={`lang-switch ${className}`}>
      {langCodes.map((code) => (
        <button
          key={code}
          type="button"
          lang={code}
          aria-label={`${languages[code].lang.short}, ${languages[code].lang.name}`}
          aria-pressed={code === lang}
          onClick={() => setLang(code)}
        >
          {languages[code].lang.short}
        </button>
      ))}
    </div>
  )
}
