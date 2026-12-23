import { Link } from 'react-router'
import { ArrowRight } from '../components/ui/Arrows'
import { PageMeta } from '../components/ui/PageMeta'
import { delay } from '../components/ui/motion'

export function NotFoundPage() {
  return (
    <>
      <PageMeta title="Page not found" description="The page you were looking for could not be found." />
      <meta name="robots" content="noindex" />
      <section className="container-x grid min-h-[80svh] content-center pt-32 pb-20">
        <p className="eyebrow text-muted">Error 404</p>
        <h1 className="display-xl mt-6 text-[clamp(3rem,10vw,9rem)]">
          <span className="line-mask"><span style={delay(0)}>Page not</span></span>{" "}
          <span className="line-mask"><span style={delay(110)}><span className="text-gold-700">found.</span></span></span>
        </h1>
        <p className="reveal mt-8 max-w-xl text-xl text-muted">
          The page you&rsquo;re looking for has moved or never existed. These are good places to continue.
        </p>
        <div className="reveal mt-10 flex flex-wrap gap-3">
          <Link to="/" className="btn btn-primary">Back to home <ArrowRight /></Link>
          <Link to="/work" className="btn btn-outline">See our work</Link>
          <Link to="/contact" className="btn btn-outline">Contact us</Link>
        </div>
      </section>
    </>
  )
}
