import { defaultLocale, locales, type Locale } from './config'

export const pages = [
  'home',
  'identity',
  'lineUp',
  'editions',
  'privacy',
  'cookies',
  'terms',
] as const
export type Page = (typeof pages)[number]

/** Adresse de chaque page, sans le préfixe de langue. */
const slugs: Record<Page, Record<Locale, string>> = {
  home: { it: '', fr: '', en: '' },
  identity: { it: 'identita', fr: 'identite', en: 'identity' },
  editions: { it: 'edizioni', fr: 'editions', en: 'editions' },
  lineUp: { it: 'line-up', fr: 'line-up', en: 'line-up' },
  privacy: {
    it: 'privacy-policy',
    fr: 'confidentialite',
    en: 'privacy-policy',
  },
  cookies: { it: 'cookie-policy', fr: 'cookies', en: 'cookie-policy' },
  terms: {
    it: 'termini-e-condizioni',
    fr: 'conditions',
    en: 'terms-and-conditions',
  },
}

export function pathFor(page: Page, locale: Locale): string {
  const prefix = locale === defaultLocale ? '' : locale
  return '/' + [prefix, slugs[page][locale]].filter(Boolean).join('/')
}

export function allPaths(): string[] {
  return locales.flatMap((locale) => pages.map((page) => pathFor(page, locale)))
}

export function localeFromPath(pathname: string): Locale {
  const first = pathname.split('/')[1]
  return locales.find((locale) => locale === first) ?? defaultLocale
}

export function pageFromPath(pathname: string): Page | undefined {
  const path = pathname.replace(/\/+$/, '') || '/'
  const locale = localeFromPath(path)
  return pages.find((page) => pathFor(page, locale) === path)
}
