import type { LegalSections } from '../types'

/** Les articles, dont l'identifiant sert d'ancre dans la page. */
export type CookiesSections = LegalSections<
  | 'introduction'
  | 'definition'
  | 'types'
  | 'consent'
  | 'browser'
  | 'retention'
  | 'rights'
  | 'updates'
>
