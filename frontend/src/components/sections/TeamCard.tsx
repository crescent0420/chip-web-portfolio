import { initials, type TeamMember } from '../../data/team'
import { ArrowUpRight } from '../ui/Arrows'
import { useT } from '../../i18n'

export function TeamCard({ member }: { member: TeamMember }) {
  const t = useT()
  return (
    <article className="reveal flex h-full flex-col rounded-[1.25rem] border border-line p-7">
      {member.photo ? (
        <img
          src={member.photo}
          alt={t.team.photoOf(member.name)}
          width={160}
          height={160}
          loading="lazy"
          decoding="async"
          className="size-20 rounded-full bg-paper-2 object-cover"
        />
      ) : (
        <div
          className="grid size-20 place-items-center rounded-full bg-navy font-display text-2xl font-semibold text-gold-300"
          aria-hidden="true"
        >
          {initials(member.name)}
        </div>
      )}
      <h3 className="mt-6 font-display text-2xl font-semibold tracking-tight">{member.name}</h3>
      {member.role ? (
        <p className="mt-1 font-medium text-gold-700">{member.role}</p>
      ) : (
        <p className="mt-1 text-muted">{t.team.profileSoon}</p>
      )}
      {member.bio && <p className="mt-4 leading-relaxed text-muted">{member.bio}</p>}
      {member.links.length > 0 && (
        <ul className="mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-6 text-sm font-medium" aria-label={t.team.linksOf(member.name)}>
          {member.links.map((link) => (
            <li key={link.label}>
              <a className="link-u inline-flex items-center gap-1" href={link.href} target="_blank" rel="noopener noreferrer">
                {t.team.linkLabels[link.label]} <ArrowUpRight size={13} />
                <span className="sr-only">{t.common.newTab}</span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </article>
  )
}
