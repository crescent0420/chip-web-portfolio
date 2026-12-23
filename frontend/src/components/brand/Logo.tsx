import { Link } from 'react-router'
import { site } from '../../config/site'
import { useT } from '../../i18n'

/** The chip mark from the logo. The frame uses currentColor; the "C" is always brand gold. */
export function LogoMark({ className = 'size-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true" focusable="false">
      <g stroke="currentColor" strokeWidth="3.2" strokeLinecap="round">
        <rect x="15" y="15" width="34" height="34" rx="7" />
        <path d="M24 5v10M32 5v10M40 5v10M24 49v10M32 49v10M40 49v10M5 24h10M5 32h10M5 40h10M49 24h10M49 32h10M49 40h10" />
      </g>
      <path d="M37.3 26.7a7.5 7.5 0 1 0 0 10.6" stroke="var(--color-gold)" strokeWidth="3.4" strokeLinecap="round" />
      <circle cx="39.6" cy="32" r="1.9" fill="var(--color-gold)" />
    </svg>
  )
}

/** Mark + wordmark, linking home. `tone` picks colours for light or dark backgrounds. */
export function Logo({ tone = 'light', showTagline = false }: { tone?: 'light' | 'dark'; showTagline?: boolean }) {
  const onDark = tone === 'dark'
  const t = useT()
  return (
    <Link to="/" className="flex items-center gap-3" aria-label={t.common.homeLink(site.fullName)}>
      <LogoMark className={`size-9 ${onDark ? 'text-white' : 'text-ink'}`} />
      <span className="flex flex-col">
        <span className="wordmark text-[1.55rem]">{site.name}</span>{showTagline && " "}
        {showTagline && (
          <span className={`mt-1 text-[0.6rem] font-medium tracking-[0.42em] uppercase ${onDark ? 'text-white/60' : 'text-muted'}`}>
            Solutions
          </span>
        )}
      </span>
    </Link>
  )
}
