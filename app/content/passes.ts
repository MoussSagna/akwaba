import type { Localized } from '~/i18n/config'

export type Pass = {
  id: string
  name: Localized
  /** Prix en euros. */
  price: number
  days: Localized
  details: Localized
}

/** Tarifs de la 4ᵉ édition, octobre 2026. */
export const passes: readonly Pass[] = [
  {
    id: 'full',
    name: { it: 'Full Pass', fr: 'Full Pass', en: 'Full Pass' },
    price: 320,
    days: {
      it: 'Sabato e domenica',
      fr: 'Samedi et dimanche',
      en: 'Saturday and Sunday',
    },
    details: {
      it: '8 lezioni, 12 ore e 30. Iscrizione alla battle inclusa.',
      fr: '8 cours, 12 h 30. Inscription à la battle incluse.',
      en: '8 classes, 12.5 hours. Battle entry included.',
    },
  },
  {
    id: 'saturday',
    name: { it: 'Pass sabato', fr: 'Pass samedi', en: 'Saturday pass' },
    price: 200,
    days: { it: 'Giorno 1', fr: 'Jour 1', en: 'Day 1' },
    details: {
      it: '5 lezioni, 8 ore. Battle a metà prezzo.',
      fr: '5 cours, 8 heures. Battle à moitié prix.',
      en: '5 classes, 8 hours. Battle at half price.',
    },
  },
  {
    id: 'sunday',
    name: { it: 'Pass domenica', fr: 'Pass dimanche', en: 'Sunday pass' },
    price: 120,
    days: { it: 'Giorno 2', fr: 'Jour 2', en: 'Day 2' },
    details: {
      it: '3 lezioni, 4 ore e 30. Battle a metà prezzo.',
      fr: '3 cours, 4 h 30. Battle à moitié prix.',
      en: '3 classes, 4.5 hours. Battle at half price.',
    },
  },
]

export const singlePrices: readonly {
  id: string
  name: Localized
  prices: readonly number[]
}[] = [
  {
    id: 'class',
    name: { it: 'Lezione singola', fr: 'Cours à l’unité', en: 'Single class' },
    prices: [40],
  },
  {
    id: 'battle',
    name: { it: 'Battle', fr: 'Battle', en: 'Battle' },
    prices: [15],
  },
  {
    id: 'beginners',
    name: {
      it: 'Principianti, secondo la formula',
      fr: 'Débutants, selon la formule',
      en: 'Beginners, depending on package',
    },
    prices: [30, 50, 60],
  },
]
