import type { Locales } from '@/types/locales'

/** Matches astro.config: 'en' is the default locale and has no URL prefix */
const DEFAULT_LOCALE: Locales = 'en'

/** Prefixes a path with the locale, e.g. ('es', '/projects/x/') → '/es/projects/x/' */
export const localePath = (locale: Locales, path = '/') =>
  locale === DEFAULT_LOCALE ? path : `/${locale}${path === '/' ? '/' : path}`

export const projectPath = (locale: Locales, slug: string) =>
  localePath(locale, `/projects/${slug}/`)

export const locales: Locales[] = ['en', 'es']

/** Same page in another locale, e.g. ('/es/projects/x/', 'en') → '/projects/x/' */
export const alternatePath = (pathname: string, target: Locales) => {
  const withoutLocale = pathname.replace(/^\/(es)(?=\/|$)/, '') || '/'
  return localePath(target, withoutLocale)
}
