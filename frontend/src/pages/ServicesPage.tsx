import { useEffect } from 'react'
import { Link, useLocation } from 'react-router'
import { services } from '../data/services'
import { ArrowRight } from '../components/ui/Arrows'
import { PageMeta } from '../components/ui/PageMeta'
import { useT } from '../i18n'

export function ServicesPage() {
  const { hash } = useLocation()
  const t = useT()

  // Links like /services#web-development: the browser can't jump there by itself,
  // because the page is drawn after it loads.
  useEffect(() => {
    if (!hash) return
    const target = document.getElementById(decodeURIComponent(hash.slice(1)))
    target?.scrollIntoView({ block: 'start' })
  }, [hash])

  return (
    <>
      <PageMeta title={t.meta.services.title} path="/services" description={t.meta.services.description} />
      <section className="container-x pt-36 pb-16 sm:pt-44">
        <p className="eyebrow text-muted">{t.services.eyebrow}</p>
        <h1 className="display-xl mt-6 text-[clamp(2.6rem,8vw,7rem)]">
          <span className="line-mask"><span>{t.services.title}</span></span>
        </h1>
        <p className="reveal mt-8 max-w-2xl text-xl leading-relaxed text-muted">
          {t.services.intro}
        </p>
      </section>

      <section className="container-x pb-24 md:pb-32" aria-label={t.services.listLabel}>
        <ol className="border-t border-line">
          {services.map((service, i) => {
            const text = t.services.items[service.id]
            return (
            <li key={service.id} id={service.id} className="reveal grid scroll-mt-28 gap-6 border-b border-line py-12 md:grid-cols-12">
              <p className="eyebrow text-gold-700 md:col-span-1" aria-hidden="true">{String(i + 1).padStart(2, '0')}</p>
              <div className="md:col-span-6">
                <h2 className="display-lg text-[clamp(1.9rem,3.5vw,2.8rem)]">{text.title}</h2>
                <p className="mt-4 text-lg leading-relaxed text-muted">{text.description}</p>
              </div>
              <div className="md:col-span-4 md:col-start-9">
                <h3 className="eyebrow text-muted">{t.services.forExample}</h3>
                <ul className="mt-4 grid gap-2">
                  {text.examples.map((example) => (
                    <li key={example} className="flex gap-3">
                      <span className="text-gold-700" aria-hidden="true">◆</span>
                      {example}
                    </li>
                  ))}
                </ul>
                <Link to={`/contact?service=${service.id}`} className="link-u mt-6 inline-flex items-center gap-2 font-semibold">
                  {t.services.askAbout(text.title)} <ArrowRight />
                </Link>
              </div>
            </li>
            )
          })}
        </ol>
      </section>
    </>
  )
}
