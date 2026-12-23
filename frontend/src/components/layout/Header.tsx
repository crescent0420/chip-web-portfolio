import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { mainNav, primaryCta, site } from '../../config/site'
import { useScrolledPast } from '../../hooks/useScrolledPast'
import { Logo } from '../brand/Logo'
import { ArrowRight } from '../ui/Arrows'
import { LanguageSwitch } from '../ui/LanguageSwitch'
import { ThemeToggle } from '../ui/ThemeToggle'
import { useT } from '../../i18n'

export function Header() {
  const t = useT()
  const scrolled = useScrolledPast(12)
  const { pathname } = useLocation()
  // The menu remembers the page it was opened on, so any navigation closes it.
  const [openOn, setOpenOn] = useState<string | null>(null)
  const menuOpen = openOn === pathname
  const menuButton = useRef<HTMLButtonElement>(null)
  const menu = useRef<HTMLDivElement>(null)

  const closeMenu = useCallback((returnFocus: boolean) => {
    setOpenOn(null)
    if (returnFocus) menuButton.current?.focus()
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    document.body.classList.add('overflow-hidden')
    menu.current?.querySelector('a')?.focus()

    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && closeMenu(true)
    const desktop = window.matchMedia('(min-width: 1024px)')
    const onResize = (e: MediaQueryListEvent) => e.matches && closeMenu(false)
    document.addEventListener('keydown', onKey)
    desktop.addEventListener('change', onResize)
    return () => {
      document.body.classList.remove('overflow-hidden')
      document.removeEventListener('keydown', onKey)
      desktop.removeEventListener('change', onResize)
    }
  }, [menuOpen, closeMenu])

  return (
    <header className={`site-header fixed inset-x-0 top-0 z-50 ${scrolled || menuOpen ? 'is-scrolled' : ''}`}>
      <div className="container-x flex h-20 items-center justify-between gap-6">
        <Logo />
        <nav aria-label={t.common.mainNav} className="hidden lg:block">
          <ul className="flex items-center gap-9 text-[0.95rem] font-medium">
            {mainNav.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} className="link-u">
                  {t.common.nav[item.key]}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-3">
        <LanguageSwitch className="hidden lg:inline-flex" />
        <ThemeToggle />
        <Link to={primaryCta.to} className="btn btn-primary hidden xl:inline-flex">
          {t.common.cta} <ArrowRight />
        </Link>
        <button
          ref={menuButton}
          type="button"
          className="menu-btn -mr-2 flex size-11 flex-col items-center justify-center gap-[6px] lg:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? t.common.closeMenu : t.common.openMenu}
          onClick={() => setOpenOn(menuOpen ? null : pathname)}
        >
          <span></span>
          <span></span>
        </button>
        </div>
      </div>

      <div ref={menu} id="mobile-menu" className="fixed inset-x-0 top-20 bottom-0 overflow-y-auto bg-paper lg:hidden" hidden={!menuOpen}>
        <nav aria-label={t.common.mobileNav} className="container-x pt-4 pb-10">
          <ul>
            {mainNav.map((item, i) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className="flex items-baseline justify-between border-b border-line py-5 font-display text-4xl font-semibold tracking-tight sm:text-5xl"
                >
                  {t.common.nav[item.key]}
                  <span className="eyebrow text-muted" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </NavLink>
              </li>
            ))}
          </ul>
          <LanguageSwitch className="mt-8" />
          <Link to={primaryCta.to} className="btn btn-primary mt-8 w-full">
            {t.common.cta} <ArrowRight />
          </Link>
          <p className="mt-8 text-muted">
            {t.common.emailUs}{' '}
            <a className="text-ink underline" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </p>
        </nav>
      </div>
    </header>
  )
}
