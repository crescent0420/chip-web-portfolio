import { useSearchParams } from 'react-router'
import { site, telHref, whatsappHref } from '../config/site'
import { services } from '../data/services'
import { ContactForm } from '../components/contact/ContactForm'
import { PageMeta } from '../components/ui/PageMeta'
import { useT } from '../i18n'

export function ContactPage() {
  const [params] = useSearchParams()
  const t = useT()
  const asked = params.get('service') ?? ''
  const initialService = services.some((s) => s.id === asked) ? asked : ''
  const whatsapp = whatsappHref()

  return (
    <>
      <PageMeta title={t.meta.contact.title} path="/contact" description={t.meta.contact.description} />
      <section className="container-x pt-36 pb-24 sm:pt-44 md:pb-32">
        <p className="eyebrow text-muted">{t.contact.eyebrow}</p>
        <h1 className="display-xl mt-6 text-[clamp(2.6rem,8vw,7rem)]">
          <span className="line-mask"><span>{t.contact.title}</span></span>
        </h1>

        <div className="mt-14 grid gap-16 lg:grid-cols-12">
          <div className="reveal lg:col-span-7">
            <ContactForm initialService={initialService} />
          </div>
          <aside className="reveal grid content-start gap-8 lg:col-span-4 lg:col-start-9" aria-label={t.contact.otherWays}>
            <p className="text-lg leading-relaxed text-muted">
              {t.contact.side}
            </p>
            <div>
              <h2 className="eyebrow text-muted">{t.contact.email}</h2>
              <a className="link-u mt-2 inline-block font-display text-xl font-semibold" href={`mailto:${site.email}`}>{site.email}</a>
            </div>
            {site.phones.length > 0 && (
              <div>
                <h2 className="eyebrow text-muted">{t.contact.phone}</h2>
                <ul className="mt-2 grid gap-1">
                  {site.phones.map((phone) => (
                    <li key={phone}><a className="link-u inline-block text-lg" href={telHref(phone)}>{phone}</a></li>
                  ))}
                </ul>
              </div>
            )}
            {whatsapp && (
              <div>
                <h2 className="eyebrow text-muted">{t.contact.whatsapp}</h2>
                <a className="link-u mt-2 inline-block text-lg" href={whatsapp} target="_blank" rel="noopener noreferrer">{t.contact.messageUs}</a>
              </div>
            )}
            <div>
              <h2 className="eyebrow text-muted">{t.contact.basedIn}</h2>
              <p className="mt-2 text-lg">{site.location}</p>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
