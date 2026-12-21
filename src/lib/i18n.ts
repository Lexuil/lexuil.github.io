import type { Locales } from '@/types/locales'

/** Matches astro.config: 'en' is the default locale and has no URL prefix */
const DEFAULT_LOCALE: Locales = 'en'

/** Prefixes a path with the locale, e.g. ('es', '/projects/x/') → '/es/projects/x/' */
export const localePath = (locale: Locales, path = '/') =>
  locale === DEFAULT_LOCALE ? path : `/${locale}${path === '/' ? '/' : path}`

export const projectPath = (locale: Locales, slug: string) =>
  localePath(locale, `/projects/${slug}/`)
