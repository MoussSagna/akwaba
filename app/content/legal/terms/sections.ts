import type { LegalSections } from '../types'

/** Les articles, dont l'identifiant sert d'ancre dans la page. */
export type TermsSections = LegalSections<
  | 'seller'
  | 'scope'
  | 'purchase'
  | 'payment'
  | 'delivery'
  | 'refunds'
  | 'filming'
  | 'medical'
  | 'liability'
  | 'entry'
  | 'law'
  | 'changes'
  | 'help'
>
