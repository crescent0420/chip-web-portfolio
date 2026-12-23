import { projects } from '../data/projects'
import { team } from '../data/team'
import { ProjectCard } from '../components/sections/ProjectCard'
import { SectionIntro } from '../components/sections/SectionIntro'
import { ArrowUpRight } from '../components/ui/Arrows'
import { PageMeta } from '../components/ui/PageMeta'

export function WorkPage() {
  const ownWork = team
    .map((m) => ({ name: m.name, link: m.links.find((l) => l.label === 'Portfolio') ?? m.links.find((l) => l.label === 'Résumé') ?? m.links.find((l) => l.label === 'GitHub') }))
    .filter((m) => m.link)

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
          <ProjectCard key={project.id} project={project} headingLevel="h2" />
        ))}
      </section>

      <section className="bg-paper-2 py-24 md:py-32" aria-labelledby="own-work">
        <div className="container-x">
          <SectionIntro id="own-work" eyebrow="Our own work" title="Each of us, individually.">
            Every member also builds on their own. Their personal projects live on their own pages.
          </SectionIntro>
          <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ownWork.map(({ name, link }) => (
              <li key={name} className="reveal">
                <a href={link!.href} target="_blank" rel="noopener noreferrer"
                  className="case-card flex items-center justify-between gap-4 rounded-[1.25rem] border border-line bg-paper p-6 transition-colors hover:border-ink">
                  <span>
                    <span className="block font-display text-xl font-semibold tracking-tight">{name}</span>
                    <span className="text-sm text-muted">{link!.label}</span>
                  </span>
                  <span className="case-arrow grid size-11 shrink-0 place-items-center rounded-full border border-line">
                    <ArrowUpRight size={16} />
                  </span>
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
