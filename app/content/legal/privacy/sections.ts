import type { LegalSections } from '../types'

/** Les articles, dont l'identifiant sert d'ancre dans la page. */
export type PrivacySections = LegalSections<
  | 'controller'
  | 'data'
  | 'processing'
  | 'recipients'
  | 'transfers'
  | 'retention'
  | 'rights'
  | 'security'
  | 'updates'
>
