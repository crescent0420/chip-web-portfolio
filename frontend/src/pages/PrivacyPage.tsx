import { site } from '../config/site'
import { PageMeta } from '../components/ui/PageMeta'
import { useT } from '../i18n'

export function PrivacyPage() {
  const t = useT()
  const p = t.privacy
  return (
    <>
      <PageMeta title={t.meta.privacy.title} path="/privacy" description={t.meta.privacy.description} />
      <section className="container-x pt-36 pb-24 sm:pt-44 md:pb-32">
        <p className="eyebrow text-muted">{p.eyebrow}</p>
        <h1 className="display-xl mt-6 text-[clamp(2.6rem,8vw,7rem)]">
          <span className="line-mask"><span>{p.title}</span></span>
        </h1>
        <div className="reveal mt-12 grid max-w-2xl gap-10 text-lg leading-relaxed">
          <p className="text-muted">{p.updated}</p>
          <div>
            <h2 className="display-lg text-3xl">{p.formTitle}</h2>
            <p className="mt-4 text-muted">{p.form(site.email)}</p>
          </div>
          <div>
            <h2 className="display-lg text-3xl">{p.statsTitle}</h2>
            <p className="mt-4 text-muted">{p.stats}</p>
          </div>
          <div>
            <h2 className="display-lg text-3xl">{p.notTitle}</h2>
            <p className="mt-4 text-muted">{p.not}</p>
          </div>
          <div>
            <h2 className="display-lg text-3xl">{p.choicesTitle}</h2>
            <p className="mt-4 text-muted">
              {p.choices}{' '}
              <a className="font-semibold text-ink underline" href={`mailto:${site.email}`}>{site.email}</a>.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
