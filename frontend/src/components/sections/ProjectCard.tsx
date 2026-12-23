import type { Project } from '../../data/projects'
import { ArrowUpRight } from '../ui/Arrows'

const statusStyle: Record<Project['status'], string> = {
  Live: 'bg-emerald-700 text-white',
  Complete: 'bg-ink text-paper',
  'In progress': 'border border-ink text-ink',
}

export function ProjectCard({ project, headingLevel = 'h3' }: { project: Project; headingLevel?: 'h2' | 'h3' }) {
  const Heading = headingLevel
  const live = project.links[0]

  return (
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
  )
}
