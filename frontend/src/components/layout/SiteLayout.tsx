import { useRef } from 'react'
import { Outlet, ScrollRestoration } from 'react-router'
import { usePageEffects } from '../../hooks/usePageEffects'
import { BackToTop } from './BackToTop'
import { Footer } from './Footer'
import { Header } from './Header'

export function SiteLayout() {
  const main = useRef<HTMLElement>(null)
  usePageEffects(main)

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <Header />
      <main id="main" ref={main} tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
      <BackToTop />
      <ScrollRestoration />
    </>
  )
}
