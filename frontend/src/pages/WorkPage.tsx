import { projects } from '../data/projects'
import { team } from '../data/team'
import { ProjectCard } from '../components/sections/ProjectCard'
import { SectionIntro } from '../components/sections/SectionIntro'
import { ArrowUpRight } from '../components/ui/Arrows'
import { PageMeta } from '../components/ui/PageMeta'

export function WorkPage() {
  // Members who have listed their own projects, in team (C.H.I.P) order.
  const members = team.filter((m) => m.work && m.work.length > 0)

  return (
    <>
      <PageMeta title="Work" path="/work" description="Projects the CHIP Solutions team built together, and links to each member's own work." />
      <section className="container-x pt-36 pb-16 sm:pt-44">
        <p className="eyebrow text-muted">Work</p>
        <h1 className="display-xl mt-6 text-[clamp(2.6rem,8vw,7rem)]">
          <span className="line-mask"><span>Our projects.</span></span>
        </h1>
        <p className="reveal mt-8 max-w-2xl text-xl leading-relaxed text-muted">
          What we built as a team. Every project here is real and can be opened and tried.
        </p>
      </section>

      <section className="container-x grid gap-24 pb-24 md:pb-32" aria-label="Team projects">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} headingLevel="h2" full />
        ))}
      </section>

      <section className="bg-paper-2 py-24 md:py-32" aria-labelledby="own-work">
        <div className="container-x">
          <SectionIntro id="own-work" eyebrow="Our own work" title="Each of us, individually.">
            Every member also builds on their own. Open any project to see it for yourself.
          </SectionIntro>
          <div className="mt-14 grid gap-16">
            {members.map((member) => {
              const page = member.links.find((l) => l.label === 'Portfolio') ?? member.links.find((l) => l.label === 'GitHub')
              return (
                <section key={member.name} aria-label={`${member.name}’s work`}>
                  <div className="reveal flex flex-wrap items-end justify-between gap-x-8 gap-y-2 border-b border-line pb-4">
                    <div>
                      <h3 className="font-display text-2xl font-semibold tracking-tight">{member.name}</h3>
                      <p className="mt-1 text-sm font-medium text-gold-800">{member.role}</p>
                    </div>
                    {page && (
                      <a className="link-u inline-flex items-center gap-1 text-sm font-medium" href={page.href} target="_blank" rel="noopener noreferrer">
                        {page.label} <ArrowUpRight size={13} />
                        <span className="sr-only">(opens in a new tab)</span>
                      </a>
                    )}
                  </div>
                  <ul className="mt-5 flex flex-wrap gap-3">
                    {member.work!.map((item) => (
                      <li key={item.title} className="reveal">
                        {item.link ? (
                          <a className="inline-flex items-center gap-2 rounded-full border border-line bg-paper px-5 py-2.5 font-medium transition-colors hover:border-ink"
                            href={item.link.href} target="_blank" rel="noopener noreferrer">
                            {item.title} <ArrowUpRight size={13} />
                            <span className="sr-only">({item.link.label}, opens in a new tab)</span>
                          </a>
                        ) : (
                          <span className="inline-flex rounded-full border border-line bg-paper px-5 py-2.5 font-medium">{item.title}</span>
                        )}
                      </li>
                    ))}
                  </ul>
                </section>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}
