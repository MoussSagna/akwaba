import type { Localized } from '~/i18n/config'

import { styles, type TeacherId } from './teachers'

export type Day = 'saturday' | 'sunday'
export type SessionKind = 'class' | 'beginners' | 'party'

export type Session = {
  id: string
  day: Day
  /** Heure locale, au format HH:MM. */
  start: string
  end: string
  kind: SessionKind
  title: Localized
  teachers: readonly TeacherId[]
}

/** Dates de la 4ᵉ édition, au format AAAA-MM-JJ. */
export const days: readonly { id: Day; date: string }[] = [
  { id: 'saturday', date: '2026-10-24' },
  { id: 'sunday', date: '2026-10-25' },
]

export const sessions: readonly Session[] = [
  {
    id: 'coupe-decale-ndombolo',
    day: 'saturday',
    start: '10:30',
    end: '12:00',
    kind: 'class',
    title: styles.coupeDecaleNdombolo,
    teachers: ['manu', 'carlos', 'momo'],
  },
  {
    id: 'azonto',
    day: 'saturday',
    start: '12:15',
    end: '14:15',
    kind: 'class',
    title: {
      it: 'Azonto intensivo',
      fr: 'Azonto intensif',
      en: 'Azonto intensive',
    },
    teachers: ['eflex'],
  },
  {
    id: 'coupe-decale',
    day: 'saturday',
    start: '14:45',
    end: '16:15',
    kind: 'class',
    title: styles.coupeDecale,
    teachers: ['alaingo'],
  },
  {
    id: 'choreography',
    day: 'saturday',
    start: '16:30',
    end: '18:00',
    kind: 'class',
    title: styles.choreography,
    teachers: ['banana', 'crissa'],
  },
  {
    id: 'ivory-coast',
    day: 'saturday',
    start: '18:15',
    end: '19:45',
    kind: 'class',
    title: {
      it: 'Afro tradizionale, Costa d’Avorio',
      fr: 'Afro traditionnel, Côte d’Ivoire',
      en: 'Traditional Afro, Ivory Coast',
    },
    teachers: ['elia'],
  },
  {
    id: 'kuduro',
    day: 'sunday',
    start: '10:30',
    end: '12:00',
    kind: 'class',
    title: styles.kuduro,
    teachers: ['miguel'],
  },
  {
    id: 'togo',
    day: 'sunday',
    start: '10:30',
    end: '12:30',
    kind: 'beginners',
    title: styles.togo,
    teachers: ['bruno'],
  },
  {
    id: 'amapiano',
    day: 'sunday',
    start: '12:15',
    end: '13:45',
    kind: 'class',
    title: styles.amapiano,
    teachers: ['vanessa'],
  },
  {
    id: 'afrofusion',
    day: 'sunday',
    start: '13:30',
    end: '15:30',
    kind: 'beginners',
    title: styles.afrofusion,
    teachers: ['divine', 'iyobi'],
  },
  {
    id: 'mbokalisation',
    day: 'sunday',
    start: '14:00',
    end: '15:30',
    kind: 'class',
    title: styles.mbokalisation,
    teachers: ['jey'],
  },
  {
    id: 'battle',
    day: 'sunday',
    start: '16:30',
    end: '19:30',
    kind: 'party',
    title: {
      it: 'DJ set e battle Akwaba',
      fr: 'DJ set et battle Akwaba',
      en: 'DJ set and Akwaba battle',
    },
    teachers: [],
  },
]
