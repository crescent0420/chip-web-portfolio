import type { Project } from '../../data/projects'
import { useT } from '../../i18n'
import { ArrowUpRight } from '../ui/Arrows'

const statusStyle: Record<Project['status'], string> = {
  Live: 'bg-emerald-700 text-white',
  Complete: 'bg-navy text-white',
  'In progress': 'border border-ink text-ink',
}

export function ProjectCard({ project, headingLevel = 'h3', full = false }: { project: Project; headingLevel?: 'h2' | 'h3'; full?: boolean }) {
  const t = useT()
  const text = t.project.items[project.id]
  const Heading = headingLevel
  const SubHeading = headingLevel === 'h2' ? 'h3' : 'h4'

  return (
    <div>
    <article className="case-card reveal grid gap-8 md:grid-cols-12 md:items-center" aria-labelledby={`project-${project.id}`}>
      <div className="case-media aspect-[16/10] md:col-span-7">
        {project.image ? (
          <img src={project.image} alt={text.imageAlt} width={960} height={600} loading="lazy" decoding="async" />
        ) : (
          <div className="grid h-full place-items-center font-display text-4xl font-semibold text-muted">{project.name}</div>
        )}
      </div>
      <div className="md:col-span-5">
        <div className="flex flex-wrap items-center gap-3">
          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyle[project.status]}`}>{t.project.status[project.status]}</span>
          <span className="eyebrow text-muted">{project.year}</span>
        </div>
        <Heading id={`project-${project.id}`} className="display-lg mt-5 text-[clamp(2rem,4vw,3.2rem)]">
          {project.name}
        </Heading>
        {text.origin && <p className="eyebrow mt-3 text-gold-800">{text.origin}</p>}
        <p className="mt-5 text-lg leading-relaxed text-muted">{text.summary}</p>
        <ul className="mt-6 grid gap-2">
          {text.built.map((item) => (
            <li key={item} className="flex gap-3">
              <span className="text-gold-700" aria-hidden="true">◆</span>
              {item}
            </li>
          ))}
        </ul>
        <dl className="mt-6 grid gap-3 border-t border-line pt-6 text-sm">
          <div className="flex flex-wrap gap-x-3">
            <dt className="eyebrow text-muted">{t.project.builtWith}</dt>
            <dd>{project.tech.join(', ')}</dd>
          </div>
          <div className="flex flex-wrap gap-x-3">
            <dt className="eyebrow text-muted">{t.project.team}</dt>
            <dd>{project.members.join(', ')}</dd>
          </div>
        </dl>
        <a href={project.href} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-8">
          {text.visit} <ArrowUpRight size={16} />
          <span className="sr-only">{t.common.newTab}</span>
        </a>
      </div>
    </article>
    {full && (
      <div role="region" className="reveal mt-12 grid gap-10 rounded-[1.25rem] border border-line p-8 md:grid-cols-3 md:p-10" aria-label={t.project.caseStudy(project.name)}>
        <section>
          <SubHeading className="eyebrow text-gold-800">{t.project.problem}</SubHeading>
          <p className="mt-4 leading-relaxed">{text.problem}</p>
        </section>
        <section>
          <SubHeading className="eyebrow text-gold-800">{t.project.whatWeDid}</SubHeading>
          <ul className="mt-4 grid gap-3 leading-relaxed">
            {text.approach.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </section>
        <section>
          <SubHeading className="eyebrow text-gold-800">{t.project.result}</SubHeading>
          <ul className="mt-4 grid gap-3 leading-relaxed">
            {text.result.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </section>
      </div>
    )}
    </div>
  )
}
