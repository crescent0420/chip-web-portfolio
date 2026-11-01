import { createBrowserRouter } from 'react-router'
import { SiteLayout } from './components/layout/SiteLayout'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'
import { PlaceholderPage } from './pages/PlaceholderPage'

export const router = createBrowserRouter([
  {
    element: <SiteLayout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/work', element: <PlaceholderPage eyebrow="Work" title="Our projects." path="/work" /> },
      { path: '/services', element: <PlaceholderPage eyebrow="Services" title="What we do." path="/services" /> },
      { path: '/about', element: <PlaceholderPage eyebrow="About" title="Who we are." path="/about" /> },
      { path: '/contact', element: <PlaceholderPage eyebrow="Contact" title="Let’s talk." path="/contact" /> },
      { path: '/privacy', element: <PlaceholderPage eyebrow="Privacy" title="Privacy policy." path="/privacy" /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
