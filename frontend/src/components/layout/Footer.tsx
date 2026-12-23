import { Link, useLocation } from 'react-router'
import { configuredSocialLinks, mainNav, primaryCta, site, whatsappHref } from '../../config/site'
import { services } from '../../data/services'
import { Logo } from '../brand/Logo'
import { ArrowRight } from '../ui/Arrows'

const year = new Date().getFullYear()

export function Footer() {
  const socials = configuredSocialLinks()
  const whatsapp = whatsappHref()
  // The contact page already is the call to action.
  const showCta = useLocation().pathname !== '/contact'

  return (
    <footer className="on-dark bg-navy text-white">
      <div className="container-x pt-24 pb-10">
        {showCta && (
        <div className="grid gap-12 border-b border-white/15 pb-16 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <p className="eyebrow text-gold-300">Have a problem worth solving?</p>
            <p className="display-lg mt-5 text-[clamp(2.6rem,7vw,6rem)]">Let&rsquo;s talk about what you need.</p>
          </div>
          <div className="flex flex-col items-start gap-5 lg:items-end">
            <a href={`mailto:${site.email}`} className="link-u font-display text-2xl font-semibold sm:text-3xl">
              {site.email}
            </a>
            <Link to={primaryCta.to} className="btn btn-gold">
              {primaryCta.label} <ArrowRight />
            </Link>
          </div>
        </div>
        )}

        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo tone="dark" showTagline />
            <p className="mt-5 max-w-xs text-white/70">
              A growing technology team in Rwanda, using software and IT to solve practical problems.
            </p>
          </div>
          <div>
            <h2 className="eyebrow text-white/60">Explore</h2>
            <ul className="mt-4 grid gap-2.5">
              <li><Link className="link-u" to="/">Home</Link></li>
              {mainNav.map((item) => (
                <li key={item.to}><Link className="link-u" to={item.to}>{item.label}</Link></li>
              ))}
              <li><Link className="link-u" to="/privacy">Privacy</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="eyebrow text-white/60">Services</h2>
            <ul className="mt-4 grid gap-2.5">
              {services.map((service) => (
                <li key={service.id}><Link className="link-u" to={`/services#${service.id}`}>{service.title}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="eyebrow text-white/60">Contact</h2>
            <ul className="mt-4 grid gap-2.5">
              <li><a className="link-u" href={`mailto:${site.email}`}>{site.email}</a></li>
              {site.phone && <li><a className="link-u" href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a></li>}
              {whatsapp && <li><a className="link-u" href={whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>}
              <li className="text-white/70">{site.location}</li>
              {socials.map((social) => (
                <li key={social.label}>
                  <a className="link-u" href={social.href} target="_blank" rel="noopener noreferrer">{social.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-8 text-sm text-white/60">
          <p>&copy; {year} {site.fullName}. All rights reserved.</p>
          <a href="#main" className="link-u" data-back-to-top-link>Back to top &uarr;</a>
        </div>
      </div>
    </footer>
  )
}
