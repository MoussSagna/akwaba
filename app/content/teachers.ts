import type { Localized } from '~/i18n/config'

export const styles = {
  coupeDecale: { it: 'Coupé décalé', fr: 'Coupé-décalé', en: 'Coupé-décalé' },
  choreography: { it: 'Coreografia', fr: 'Chorégraphie', en: 'Choreography' },
  togo: {
    it: 'Danza tradizionale del Togo',
    fr: 'Danse traditionnelle du Togo',
    en: 'Traditional dance from Togo',
  },
  coupeDecaleNdombolo: {
    it: 'Coupé décalé e ndombolo',
    fr: 'Coupé-décalé et ndombolo',
    en: 'Coupé-décalé and ndombolo',
  },
  afrofusion: { it: 'Afrofusion', fr: 'Afrofusion', en: 'Afrofusion' },
  azonto: { it: 'Azonto', fr: 'Azonto', en: 'Azonto' },
  traditional: {
    it: 'Afro tradizionale',
    fr: 'Afro traditionnel',
    en: 'Traditional Afro',
  },
  mbokalisation: {
    it: 'Afro mbokalisation',
    fr: 'Afro mbokalisation',
    en: 'Afro mbokalisation',
  },
  kuduro: { it: 'Kuduro', fr: 'Kuduro', en: 'Kuduro' },
  amapiano: { it: 'Amapiano', fr: 'Amapiano', en: 'Amapiano' },
} satisfies Record<string, Localized>

export type Teacher = {
  id: string
  name: string
  style: Localized
  photo: string
  /** Nom du compte, sans @. Seulement s'il est publié par le festival. */
  instagram?: string
}

/** Enseignants de la 4ᵉ édition, octobre 2026. */
export const teachers = [
  {
    id: 'alaingo',
    name: 'Alaingo',
    style: styles.coupeDecale,
    photo: '/images/teachers/alaingo.jpg',
  },
  {
    id: 'banana',
    name: 'Banana',
    style: styles.choreography,
    photo: '/images/teachers/banana.jpg',
  },
  {
    id: 'bruno',
    name: 'Bruno Bruxtar',
    style: styles.togo,
    photo: '/images/teachers/bruno.jpg',
  },
  {
    id: 'carlos',
    name: 'Carlos',
    style: styles.coupeDecaleNdombolo,
    photo: '/images/teachers/carlos.jpg',
  },
  {
    id: 'crissa',
    name: 'Crissa',
    style: styles.choreography,
    photo: '/images/teachers/crissa.jpg',
  },
  {
    id: 'divine',
    name: 'Divine',
    style: styles.afrofusion,
    photo: '/images/teachers/divine.jpg',
  },
  {
    id: 'eflex',
    name: 'E-Flex',
    style: styles.azonto,
    photo: '/images/teachers/eflex.jpg',
  },
  {
    id: 'elia',
    name: 'Elia Nahi',
    style: styles.traditional,
    photo: '/images/teachers/elia.jpg',
  },
  {
    id: 'iyobi',
    name: 'Iyobi',
    style: styles.afrofusion,
    photo: '/images/teachers/iyobi.jpg',
  },
  {
    id: 'jey',
    name: 'Jey_Jizer',
    style: styles.mbokalisation,
    photo: '/images/teachers/jey.jpg',
  },
  {
    id: 'manu',
    name: 'Manu Ange',
    style: styles.coupeDecaleNdombolo,
    photo: '/images/teachers/manu.jpg',
  },
  {
    id: 'miguel',
    name: 'Miguel Albino',
    style: styles.kuduro,
    photo: '/images/teachers/miguel.jpg',
  },
  {
    id: 'momo',
    name: 'Momo',
    style: styles.coupeDecaleNdombolo,
    photo: '/images/teachers/momo.jpg',
  },
  {
    id: 'vanessa',
    name: 'Vanessa',
    style: styles.amapiano,
    photo: '/images/teachers/vanessa.jpg',
    instagram: 'lavanilicious',
  },
] as const satisfies readonly Teacher[]

export type TeacherId = (typeof teachers)[number]['id']

export function teacherName(id: TeacherId): string {
  return teachers.find((teacher) => teacher.id === id)!.name
}
