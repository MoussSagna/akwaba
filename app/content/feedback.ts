import type { Localized } from '~/i18n/config'

type Options = readonly Localized[]

/** Réponses proposées dans le questionnaire de la page Avis. */
export const liked: Options = [
  {
    it: 'Spettacoli e performance',
    fr: 'Spectacles et performances',
    en: 'Shows and performances',
  },
  {
    it: 'Workshop e lezioni di danza',
    fr: 'Workshops et cours de danse',
    en: 'Workshops and dance classes',
  },
  { it: 'Musica', fr: 'Musique', en: 'Music' },
  {
    it: 'Mercatino e partner',
    fr: 'Marché et partenaires',
    en: 'Market and partners',
  },
  { it: 'Cibo e ristoro', fr: 'Restauration', en: 'Food and drink' },
  { it: 'Atmosfera', fr: 'Ambiance', en: 'Atmosphere' },
  { it: 'Organizzazione', fr: 'Organisation', en: 'Organisation' },
]

export const discovery: Options = [
  { it: 'Social', fr: 'Réseaux sociaux', en: 'Social media' },
  { it: 'Passaparola', fr: 'Bouche-à-oreille', en: 'Word of mouth' },
  { it: 'Sito web', fr: 'Site web', en: 'Website' },
  { it: 'Locandine / stampa', fr: 'Affiches / presse', en: 'Posters / press' },
  { it: 'Newsletter', fr: 'Newsletter', en: 'Newsletter' },
  { it: 'Altro', fr: 'Autre', en: 'Other' },
]

export const comeBack: Options = [
  { it: 'Sì, sicuramente', fr: 'Oui, certainement', en: 'Yes, definitely' },
  { it: 'Probabilmente', fr: 'Probablement', en: 'Probably' },
  { it: 'Non so', fr: 'Je ne sais pas', en: 'I don’t know' },
  { it: 'No', fr: 'Non', en: 'No' },
]
