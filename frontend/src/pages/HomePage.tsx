import { Link } from 'react-router'
import { primaryCta, site } from '../config/site'
import { services } from '../data/services'
import { ArrowRight } from '../components/ui/Arrows'
import { PageMeta } from '../components/ui/PageMeta'
import { Rotator } from '../components/ui/Rotator'
import { delay } from '../components/ui/motion'

export function HomePage() {
  const marqueeItems = services.map((s) => s.title)

  return (
    <>
      <PageMeta />

      <section className="container-x pt-36 pb-14 sm:pt-44 md:pb-20">
        <div className="reveal flex flex-wrap items-center gap-x-8 gap-y-2">
          <p className="eyebrow">Technology services team</p>
          <p className="eyebrow text-muted">{site.location}</p>
        </div>
        <h1 className="display-xl mt-8 text-[clamp(2.4rem,9vw,9.5rem)]">
          <span className="line-mask"><span style={delay(0)}>Practical technology</span></span>
          <span className="line-mask"><span style={delay(110)}>for the problems</span></span>
          <span className="line-mask"><span style={delay(220)}><span className="text-gold-700">you actually have.</span></span></span>
        </h1>
        <div className="mt-14 grid gap-10 border-t border-line pt-8 md:grid-cols-12 md:items-end">
          <div className="reveal md:col-span-6" style={delay(200)}>
            <p className="text-lg leading-relaxed text-muted md:text-xl">
              {site.fullName} is a team of four building websites, mobile apps and custom software, and keeping
              computers and systems running, for people and organisations in Rwanda.
            </p>
            <p className="mt-6 font-display text-xl font-semibold sm:text-2xl">
              Built for{' '}
              <Rotator className="text-gold-700" words={['individuals.', 'small businesses.', 'start-ups.', 'community organisations.']} />
            </p>
          </div>
          <div className="reveal flex flex-wrap gap-3 md:col-span-5 md:col-start-8 md:justify-end" style={delay(300)}>
            <Link to={primaryCta.to} className="btn btn-primary">
              {primaryCta.label} <ArrowRight />
            </Link>
            <Link to="/work" className="btn btn-outline">Explore our work</Link>
          </div>
        </div>
      </section>

      <section className="on-dark mt-10 bg-ink py-7 text-white md:mt-16" aria-label="What we do">
        <div className="marquee">
          <div className="marquee__track font-display text-[clamp(2rem,5vw,4.2rem)] font-semibold tracking-tight" aria-hidden="true">
            {[0, 1].map((copy) => (
              <div className="flex" key={copy}>
                {marqueeItems.map((item) => (
                  <span key={item} className="flex items-center gap-10 pr-10">
                    {item} <span className="text-gold" aria-hidden="true">◆</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
          <p className="sr-only">{marqueeItems.join(', ')}.</p>
        </div>
      </section>

      <section className="container-x py-24 md:py-32">
        <p className="eyebrow text-muted">Coming next</p>
        <p className="reveal mt-4 max-w-2xl text-lg text-muted">
          Services, featured projects, the team, how we work and the contact call-to-action are added in the next
          build step.
        </p>
      </section>
    </>
  )
}
