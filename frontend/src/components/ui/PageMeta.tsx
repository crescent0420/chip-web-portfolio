import { site } from '../../config/site'
import { useT } from '../../i18n'

type PageMetaProps = {
  /** Page title without the company name; omit on the home page. */
  title?: string
  description?: string
  /** Path of this page, e.g. "/services". Used for the canonical URL once `site.url` is set. */
  path?: string
}

/** Per-page <title> and meta tags. React 19 hoists these into <head>. */
export function PageMeta({ title, description, path = '/' }: PageMetaProps) {
  const t = useT()
  description ??= t.meta.description
  const fullTitle = title ? `${title} — ${site.fullName}` : `${site.fullName} — ${t.meta.tagline}`
  const canonical = site.url ? `${site.url}${path === '/' ? '' : path}` : null

  return (
    <>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      {canonical && <link rel="canonical" href={canonical} />}
      {canonical && <meta property="og:url" content={canonical} />}
    </>
  )
}
