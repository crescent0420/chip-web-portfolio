import { PageMeta } from '../components/ui/PageMeta'

/** Temporary page shell used until each page's content is built. */
export function PlaceholderPage({ eyebrow, title, path }: { eyebrow: string; title: string; path: string }) {
  return (
    <>
      <PageMeta title={eyebrow} path={path} />
      <section className="container-x min-h-[60svh] pt-36 pb-20 sm:pt-44">
        <p className="eyebrow text-muted">{eyebrow}</p>
        <h1 className="display-xl mt-6 text-[clamp(2.6rem,8vw,7rem)]">
          <span className="line-mask"><span>{title}</span></span>
        </h1>
        <p className="reveal mt-8 max-w-xl text-lg text-muted">This page&rsquo;s content is added in the next build step.</p>
      </section>
    </>
  )
}
