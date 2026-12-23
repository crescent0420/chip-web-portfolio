import { Link } from 'react-router'
import { ArrowRight } from '../components/ui/Arrows'
import { PageMeta } from '../components/ui/PageMeta'
import { delay } from '../components/ui/motion'
import { useT } from '../i18n'

export function NotFoundPage() {
  const t = useT()
  return (
    <>
      <PageMeta title={t.meta.notFound.title} description={t.meta.notFound.description} />
      <meta name="robots" content="noindex" />
      <section className="container-x grid min-h-[80svh] content-center pt-32 pb-20">
        <p className="eyebrow text-muted">{t.notFound.eyebrow}</p>
        <h1 className="display-xl mt-6 text-[clamp(3rem,10vw,9rem)]">
          <span className="line-mask"><span style={delay(0)}>{t.notFound.headline[0]}</span></span>{" "}
          <span className="line-mask"><span style={delay(110)}><span className="text-gold-700">{t.notFound.headline[1]}</span></span></span>
        </h1>
        <p className="reveal mt-8 max-w-xl text-xl text-muted">
          {t.notFound.text}
        </p>
        <div className="reveal mt-10 flex flex-wrap gap-3">
          <Link to="/" className="btn btn-primary">{t.notFound.home} <ArrowRight /></Link>
          <Link to="/work" className="btn btn-outline">{t.notFound.work}</Link>
          <Link to="/contact" className="btn btn-outline">{t.notFound.contact}</Link>
        </div>
      </section>
    </>
  )
}
