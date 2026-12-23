import type { Project } from '../../data/projects'
import { ArrowUpRight } from '../ui/Arrows'

const statusStyle: Record<Project['status'], string> = {
  Live: 'bg-emerald-700 text-white',
  Complete: 'bg-navy text-white',
  'In progress': 'border border-ink text-ink',
}

export function ProjectCard({ project, headingLevel = 'h3', full = false }: { project: Project; headingLevel?: 'h2' | 'h3'; full?: boolean }) {
  const Heading = headingLevel
  const SubHeading = headingLevel === 'h2' ? 'h3' : 'h4'
  const live = project.links[0]
  const study = full ? project.caseStudy : undefined

  return (
    <div>
    <article className="case-card reveal grid gap-8 md:grid-cols-12 md:items-center" aria-labelledby={`project-${project.id}`}>
      <div className="case-media aspect-[16/10] md:col-span-7">
        {project.image ? (
          <img src={project.image.src} alt={project.image.alt} width={960} height={600} loading="lazy" decoding="async" />
        ) : (
          <div className="grid h-full place-items-center font-display text-4xl font-semibold text-muted">{project.name}</div>
        )}
      </div>
      <div className="md:col-span-5">
        <div className="flex flex-wrap items-center gap-3">
          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyle[project.status]}`}>{project.status}</span>
          <span className="eyebrow text-muted">{project.year}</span>
        </div>
        <Heading id={`project-${project.id}`} className="display-lg mt-5 text-[clamp(2rem,4vw,3.2rem)]">
          {project.name}
        </Heading>
        {project.origin && <p className="eyebrow mt-3 text-gold-800">{project.origin}</p>}
        <p className="mt-5 text-lg leading-relaxed text-muted">{project.summary}</p>
        <ul className="mt-6 grid gap-2">
          {project.built.map((item) => (
            <li key={item} className="flex gap-3">
              <span className="text-gold-700" aria-hidden="true">◆</span>
              {item}
            </li>
          ))}
        </ul>
        <dl className="mt-6 grid gap-3 border-t border-line pt-6 text-sm">
          <div className="flex flex-wrap gap-x-3">
            <dt className="eyebrow text-muted">Built with</dt>
            <dd>{project.tech.join(', ')}</dd>
          </div>
          <div className="flex flex-wrap gap-x-3">
            <dt className="eyebrow text-muted">Team</dt>
            <dd>{project.members.join(', ')}</dd>
          </div>
        </dl>
        {live && (
          <a href={live.href} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-8">
            {live.label} <ArrowUpRight size={16} />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        )}
      </div>
    </article>
    {study && (
      <div role="region" className="reveal mt-12 grid gap-10 rounded-[1.25rem] border border-line p-8 md:grid-cols-3 md:p-10" aria-label={`${project.name} case study`}>
        <section>
          <SubHeading className="eyebrow text-gold-800">The problem</SubHeading>
          <p className="mt-4 leading-relaxed">{study.problem}</p>
        </section>
        <section>
          <SubHeading className="eyebrow text-gold-800">What we did</SubHeading>
          <ul className="mt-4 grid gap-3 leading-relaxed">
            {study.approach.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </section>
        <section>
          <SubHeading className="eyebrow text-gold-800">The result</SubHeading>
          <ul className="mt-4 grid gap-3 leading-relaxed">
            {study.result.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </section>
      </div>
    )}
    </div>
  )
}
