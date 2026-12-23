import { site } from '../config/site'
import { team } from '../data/team'
import { ProcessSteps } from '../components/sections/ProcessSteps'
import { SectionIntro } from '../components/sections/SectionIntro'
import { TeamCard } from '../components/sections/TeamCard'
import { PageMeta } from '../components/ui/PageMeta'

export function AboutPage() {
  return (
    <>
      <PageMeta title="About" path="/about" description="Meet the four people behind CHIP Solutions and how we work." />
      <section className="container-x pt-36 pb-16 sm:pt-44">
        <p className="eyebrow text-muted">About</p>
        <h1 className="display-xl mt-6 text-[clamp(2.6rem,8vw,7rem)]">
          <span className="line-mask"><span>Who we are.</span></span>
        </h1>
        <div className="reveal mt-10 grid max-w-4xl gap-6 text-xl leading-relaxed text-muted md:grid-cols-2">
          <p>
            {site.fullName} is a young technology team based in {site.location.split(',')[0]}. We are students and
            early-career developers who have already built and shipped real systems together.
          </p>
          <p>
            Like the chip in our logo, we want to be the small part that makes everything else work: the website, the
            app, the database or simply the computer that has to be running on Monday morning.
          </p>
        </div>
      </section>

      <section className="container-x pb-24 md:pb-32" aria-labelledby="team-heading">
        <SectionIntro id="team-heading" eyebrow="The team" title="The people you will talk to." />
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
          <SectionIntro id="process-heading" eyebrow="How we work" title="Simple, clear, step by step." />
          <div className="mt-14">
            <ProcessSteps />
          </div>
        </div>
      </section>
    </>
  )
}
