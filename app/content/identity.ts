import type { Localized } from '~/i18n/config'

import { photos, type Photo } from './photos'

export const values: readonly {
  id: string
  name: Localized
  text: Localized
  photo: Photo
}[] = [
  {
    id: 'welcome',
    photo: photos.break,
    name: { it: 'Accoglienza', fr: 'Accueil', en: 'Welcome' },
    text: {
      it: 'Un ambiente aperto e inclusivo, dove ogni persona si sente rispettata e valorizzata.',
      fr: 'Un espace ouvert, où chaque personne se sent respectée et valorisée.',
      en: 'An open space where every person feels respected and valued.',
    },
  },
  {
    id: 'integration',
    photo: photos.duo,
    name: { it: 'Integrazione', fr: 'Intégration', en: 'Integration' },
    text: {
      it: 'L’incontro tra culture diverse, per trasformare le differenze in dialogo e crescita.',
      fr: 'La rencontre entre les cultures, pour faire des différences un dialogue.',
      en: 'Cultures meeting, so that differences become dialogue.',
    },
  },
  {
    id: 'sharing',
    photo: photos['table-laugh'],
    name: { it: 'Condivisione', fr: 'Partage', en: 'Sharing' },
    text: {
      it: 'Una comunità in cui esperienze, storie e passioni si vivono insieme.',
      fr: 'Une communauté qui se construit par les expériences, les récits et les passions.',
      en: 'A community built through experiences, stories and passions.',
    },
  },
]

export const founders = ['N’Guessan Ettien', 'Asukani Bondo Symphorien']

/** Partenaires de la 4ᵉ édition, octobre 2026. */
export const partners = [
  'BB Style',
  'Neni Lab Crochet',
  'SV Studio',
  'YOSOYO Brand',
]
