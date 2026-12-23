import { Link } from 'react-router'
import { primaryCta, site } from '../config/site'
import { projects } from '../data/projects'
import { services } from '../data/services'
import { team } from '../data/team'
import { ProcessSteps } from '../components/sections/ProcessSteps'
import { ProjectCard } from '../components/sections/ProjectCard'
import { SectionIntro } from '../components/sections/SectionIntro'
import { ArrowRight } from '../components/ui/Arrows'
import { PageMeta } from '../components/ui/PageMeta'
import { Rotator } from '../components/ui/Rotator'
import { delay } from '../components/ui/motion'
import { useT } from '../i18n'

export function HomePage() {
  const t = useT()
  const marqueeItems = services.map((s) => t.services.items[s.id].title)
  const featured = projects[0]

  return (
    <>
      <PageMeta />

      <section className="container-x pt-36 pb-14 sm:pt-44 md:pb-20">
        <div className="reveal flex flex-wrap items-center gap-x-8 gap-y-2">
          <p className="eyebrow">{t.home.eyebrow}</p>
          <p className="eyebrow text-muted">{site.location}</p>
        </div>
        <h1 className="display-xl mt-8 text-[clamp(2.4rem,9vw,9.5rem)]">
          <span className="line-mask"><span style={delay(0)}>{t.home.headline[0]}</span></span>{" "}
          <span className="line-mask"><span style={delay(110)}>{t.home.headline[1]}</span></span>{" "}
          <span className="line-mask"><span style={delay(220)}><span className="text-gold-700">{t.home.headline[2]}</span></span></span>
        </h1>
        <div className="mt-14 grid gap-10 border-t border-line pt-8 md:grid-cols-12 md:items-end">
          <div className="reveal md:col-span-6" style={delay(200)}>
            <p className="text-lg leading-relaxed text-muted md:text-xl">
              {t.home.intro(site.fullName)}
            </p>
            <p className="mt-6 font-display text-xl font-semibold sm:text-2xl">
              {t.home.builtFor}{' '}
              <Rotator key={t.lang.short} className="text-gold-700" words={t.home.audiences} />
            </p>
          </div>
          <div className="reveal flex flex-wrap gap-3 md:col-span-5 md:col-start-8 md:justify-end" style={delay(300)}>
            <Link to={primaryCta.to} className="btn btn-primary">
              {t.common.cta} <ArrowRight />
            </Link>
            <Link to="/work" className="btn btn-outline">{t.home.explore}</Link>
          </div>
        </div>
      </section>

      <section className="on-dark mt-10 bg-navy py-7 text-white md:mt-16" aria-label={t.home.whatWeDo}>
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

      <section className="container-x py-24 md:py-32" aria-labelledby="home-services">
        <SectionIntro id="home-services" eyebrow={t.home.servicesEyebrow} title={t.home.servicesTitle}>
          {t.home.servicesText}
        </SectionIntro>
        <ul className="mt-14 grid border-t border-line sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <li key={service.id} className="reveal border-b border-line sm:odd:border-r lg:border-r lg:[&:nth-child(3n)]:border-r-0" style={delay((i % 3) * 80)}>
              <Link to={`/services#${service.id}`} className="group block h-full p-7 transition-colors hover:bg-paper-2">
                <span className="eyebrow text-gold-700" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight">{t.services.items[service.id].title}</h3>
                <p className="mt-3 text-muted">{t.services.items[service.id].summary}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {featured && (
        <section className="bg-paper-2 py-24 md:py-32" aria-labelledby="home-work">
          <div className="container-x">
            <SectionIntro id="home-work" eyebrow={t.home.workEyebrow} title={t.home.workTitle} />
            <div className="mt-14">
              <ProjectCard project={featured} />
            </div>
            <Link to="/work" className="btn btn-outline mt-14">{t.home.seeAllWork} <ArrowRight /></Link>
          </div>
        </section>
      )}

      <section className="container-x py-24 md:py-32" aria-labelledby="home-team">
        <SectionIntro id="home-team" eyebrow={t.home.teamEyebrow} title={t.home.teamTitle}>
          {t.home.teamText}
        </SectionIntro>
        <ul className="mt-14 grid gap-px overflow-hidden rounded-[1.25rem] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member, i) => (
            <li key={member.name} className="reveal bg-paper p-7" style={delay(i * 80)}>
              <p className="font-display text-xl font-semibold tracking-tight">{member.name}</p>
              <p className="mt-1 text-sm text-muted">{member.role || t.team.profileSoon}</p>
            </li>
          ))}
        </ul>
        <Link to="/about" className="btn btn-outline mt-10">{t.home.meetTeam} <ArrowRight /></Link>
      </section>

      <section className="container-x pb-24 md:pb-32" aria-labelledby="home-process">
        <SectionIntro id="home-process" eyebrow={t.home.processEyebrow} title={t.home.processTitle} />
        <div className="mt-14">
          <ProcessSteps />
        </div>
      </section>
    </>
  )
}
