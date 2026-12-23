import { useSearchParams } from 'react-router'
import { site, whatsappHref } from '../config/site'
import { services } from '../data/services'
import { ContactForm } from '../components/contact/ContactForm'
import { PageMeta } from '../components/ui/PageMeta'

export function ContactPage() {
  const [params] = useSearchParams()
  const asked = params.get('service') ?? ''
  const initialService = services.some((s) => s.id === asked) ? asked : ''
  const whatsapp = whatsappHref()

  return (
    <>
      <PageMeta title="Contact" path="/contact" description="Tell CHIP Solutions about your project or IT problem. We reply within two working days." />
      <section className="container-x pt-36 pb-24 sm:pt-44 md:pb-32">
        <p className="eyebrow text-muted">Contact</p>
        <h1 className="display-xl mt-6 text-[clamp(2.6rem,8vw,7rem)]">
          <span className="line-mask"><span>Let’s talk.</span></span>
        </h1>

        <div className="mt-14 grid gap-16 lg:grid-cols-12">
          <div className="reveal lg:col-span-7">
            <ContactForm initialService={initialService} />
          </div>
          <aside className="reveal grid content-start gap-8 lg:col-span-4 lg:col-start-9" aria-label="Other ways to reach us">
            <p className="text-lg leading-relaxed text-muted">
              Tell us what you need in a few lines. We reply within two working days, usually sooner.
            </p>
            <div>
              <h2 className="eyebrow text-muted">Email</h2>
              <a className="link-u mt-2 inline-block font-display text-xl font-semibold" href={`mailto:${site.email}`}>{site.email}</a>
            </div>
            {site.phone && (
              <div>
                <h2 className="eyebrow text-muted">Phone</h2>
                <a className="link-u mt-2 inline-block text-lg" href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a>
              </div>
            )}
            {whatsapp && (
              <div>
                <h2 className="eyebrow text-muted">WhatsApp</h2>
                <a className="link-u mt-2 inline-block text-lg" href={whatsapp} target="_blank" rel="noopener noreferrer">Message us</a>
              </div>
            )}
            <div>
              <h2 className="eyebrow text-muted">Based in</h2>
              <p className="mt-2 text-lg">{site.location}</p>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
