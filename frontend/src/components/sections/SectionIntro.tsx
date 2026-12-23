import type { ReactNode } from 'react'

/** Eyebrow label, heading and optional intro text at the top of a section. */
export function SectionIntro({
  eyebrow,
  title,
  children,
  id,
}: {
  eyebrow: string
  title: ReactNode
  children?: ReactNode
  /** id for the heading, so the section can use aria-labelledby. */
  id?: string
}) {
  return (
    <div className="grid gap-6 md:grid-cols-12 md:items-end">
      <div className="reveal md:col-span-7">
        <p className="eyebrow text-muted">{eyebrow}</p>
        <h2 id={id} className="display-lg mt-4 text-[clamp(2.2rem,5vw,4rem)]">
          {title}
        </h2>
      </div>
      {children && <div className="reveal text-lg leading-relaxed text-muted md:col-span-5">{children}</div>}
    </div>
  )
}
