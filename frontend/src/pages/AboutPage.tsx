import { site } from '../config/site'
import { team } from '../data/team'
import { ProcessSteps } from '../components/sections/ProcessSteps'
import { SectionIntro } from '../components/sections/SectionIntro'
import { TeamCard } from '../components/sections/TeamCard'
import { PageMeta } from '../components/ui/PageMeta'
import { useT } from '../i18n'

export function AboutPage() {
  const t = useT()
  return (
    <>
      <PageMeta title={t.meta.about.title} path="/about" description={t.meta.about.description} />
      <section className="container-x pt-36 pb-16 sm:pt-44">
        <p className="eyebrow text-muted">{t.about.eyebrow}</p>
        <h1 className="display-xl mt-6 text-[clamp(2.6rem,8vw,7rem)]">
          <span className="line-mask"><span>{t.about.title}</span></span>
        </h1>
        <div className="reveal mt-10 grid max-w-4xl gap-6 text-xl leading-relaxed text-muted md:grid-cols-2">
          <p>{t.about.intro(site.fullName, site.location.split(',')[0])}</p>
          <p>{t.about.chip}</p>
        </div>
      </section>

      <section className="container-x pb-24 md:pb-32" aria-labelledby="team-heading">
        <SectionIntro id="team-heading" eyebrow={t.about.teamEyebrow} title={t.about.teamTitle} />
        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member) => (
            <li key={member.name}>
              <TeamCard member={member} />
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-paper-2 py-24 md:py-32" aria-labelledby="process-heading">
        <div className="container-x">
          <SectionIntro id="process-heading" eyebrow={t.about.processEyebrow} title={t.about.processTitle} />
          <div className="mt-14">
            <ProcessSteps />
          </div>
        </div>
      </section>
    </>
  )
}
