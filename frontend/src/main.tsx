import { Analytics } from '@vercel/analytics/react'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router/dom'
import { LanguageProvider } from './i18n/LanguageProvider'
import { router } from './router'
import './styles/index.css'

// Visitor stats (Vercel Web Analytics: no cookies). Only on the live site, so previews,
// local runs and the tests never count as visits. The team's own /admin page is not counted.
const countVisits = import.meta.env.VITE_VERCEL_ENV === 'production'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LanguageProvider>
      <RouterProvider router={router} />
    </LanguageProvider>
    {countVisits && <Analytics beforeSend={(event) => (new URL(event.url).pathname.startsWith('/admin') ? null : event)} />}
  </StrictMode>,
)
