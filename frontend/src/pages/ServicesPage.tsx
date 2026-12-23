import { useEffect } from 'react'
import { Link, useLocation } from 'react-router'
import { services } from '../data/services'
import { ArrowRight } from '../components/ui/Arrows'
import { PageMeta } from '../components/ui/PageMeta'

export function ServicesPage() {
  const { hash } = useLocation()

  // Links like /services#web-development: the browser can't jump there by itself,
  // because the page is drawn after it loads.
  useEffect(() => {
    if (!hash) return
    const target = document.getElementById(decodeURIComponent(hash.slice(1)))
    target?.scrollIntoView({ block: 'start' })
  }, [hash])

  return (
    <>
      <PageMeta title="Services" path="/services" description="IT support, web and mobile development, custom software, data and IT consulting in Kigali." />
      <section className="container-x pt-36 pb-16 sm:pt-44">
        <p className="eyebrow text-muted">Services</p>
        <h1 className="display-xl mt-6 text-[clamp(2.6rem,8vw,7rem)]">
          <span className="line-mask"><span>What we do.</span></span>
        </h1>
        <p className="reveal mt-8 max-w-2xl text-xl leading-relaxed text-muted">
          Six services, one team. Tell us the problem and we will tell you honestly which one fits, or if you need none.
        </p>
      </section>

      <section className="container-x pb-24 md:pb-32" aria-label="Our services">
        <ol className="border-t border-line">
          {services.map((service, i) => (
            <li key={service.id} id={service.id} className="reveal grid scroll-mt-28 gap-6 border-b border-line py-12 md:grid-cols-12">
              <p className="eyebrow text-gold-700 md:col-span-1" aria-hidden="true">{String(i + 1).padStart(2, '0')}</p>
              <div className="md:col-span-6">
                <h2 className="display-lg text-[clamp(1.9rem,3.5vw,2.8rem)]">{service.title}</h2>
                <p className="mt-4 text-lg leading-relaxed text-muted">{service.description}</p>
              </div>
              <div className="md:col-span-4 md:col-start-9">
                <h3 className="eyebrow text-muted">For example</h3>
                <ul className="mt-4 grid gap-2">
                  {service.examples.map((example) => (
                    <li key={example} className="flex gap-3">
                      <span className="text-gold-700" aria-hidden="true">◆</span>
                      {example}
                    </li>
                  ))}
                </ul>
                <Link to={`/contact?service=${service.id}`} className="link-u mt-6 inline-flex items-center gap-2 font-semibold">
                  Ask about {service.title.toLowerCase()} <ArrowRight />
                </Link>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </>
  )
}
