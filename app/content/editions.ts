import type { Localized } from '~/i18n/config'

export const thirdEdition: {
  stats: readonly { value: string; label: Localized }[]
  photos: readonly { src: string; alt: Localized }[]
  guests: readonly { name: string; style: Localized }[]
} = {
  stats: [
    {
      value: '+120',
      label: {
        it: 'partecipanti ai workshop',
        fr: 'participants aux workshops',
        en: 'workshop participants',
      },
    },
    {
      value: '400–500',
      label: {
        it: 'persone nel weekend',
        fr: 'personnes sur le week-end',
        en: 'people over the weekend',
      },
    },
    {
      value: '+150',
      label: {
        it: 'partecipanti all’Aperishow del sabato',
        fr: 'participants à l’Aperishow du samedi',
        en: 'people at the Saturday Aperishow',
      },
    },
  ],
  photos: [
    {
      src: '/images/editions/battle.jpg',
      alt: {
        it: 'Due danzatori faccia a faccia durante la battle',
        fr: 'Deux danseurs face à face pendant la battle',
        en: 'Two dancers face to face during the battle',
      },
    },
    {
      src: '/images/editions/dinner.jpg',
      alt: {
        it: 'Una tavolata alla cena del festival',
        fr: 'Une tablée au dîner du festival',
        en: 'A table at the festival dinner',
      },
    },
    {
      src: '/images/editions/audience.jpg',
      alt: {
        it: 'Il pubblico riunito intorno al palco',
        fr: 'Le public réuni autour de la scène',
        en: 'The audience gathered around the stage',
      },
    },
    {
      src: '/images/editions/class.jpg',
      alt: {
        it: 'Una lezione di danza davanti agli specchi',
        fr: 'Un cours de danse devant les miroirs',
        en: 'A dance class in front of the mirrors',
      },
    },
  ],
  guests: [
    {
      name: 'Selma Mylene',
      style: {
        it: 'Afro house, Svizzera',
        fr: 'Afro house, Suisse',
        en: 'Afro house, Switzerland',
      },
    },
    {
      name: 'Mere Malewa The Monster',
      style: {
        it: 'African new style e ndombolo, Francia',
        fr: 'African new style et ndombolo, France',
        en: 'African new style and ndombolo, France',
      },
    },
    {
      name: 'Sibusiso Drs',
      style: {
        it: 'Pantsula, Sudafrica',
        fr: 'Pantsula, Afrique du Sud',
        en: 'Pantsula, South Africa',
      },
    },
    {
      name: 'Clayton The Real',
      style: { it: 'Mbole, Italia', fr: 'Mbole, Italie', en: 'Mbole, Italy' },
    },
    {
      name: 'Elia Nahi',
      style: {
        it: 'Afro tradizionale, Italia',
        fr: 'Afro traditionnel, Italie',
        en: 'Traditional Afro, Italy',
      },
    },
  ],
}

/** Articles en italien, publiés sur le site actuel du festival. */
export const press: readonly { title: string; url: string; date: Localized }[] =
  [
    {
      title:
        'AKWABA Festival guida la parata urbana di Out of Control per le strade di Modena',
      url: 'https://www.akwabafestival.it/rassegna-stampa/akwaba-festival-guida-la-parata-urbana-di-out-of-control-per-le-strade-di-modena/',
      date: {
        it: 'Evento del 19 settembre 2026',
        fr: 'Événement du 19 septembre 2026',
        en: 'Event on 19 September 2026',
      },
    },
    {
      title:
        'Out of Control: la mostra di KINACT a Studio Tape per il festivalfilosofia 2026',
      url: 'https://www.akwabafestival.it/rassegna-stampa/out-of-control-la-mostra-di-kinact-a-studio-tape-per-il-festivalfilosofia-2026/',
      date: {
        it: 'Evento dal 18 al 20 settembre 2026',
        fr: 'Événement du 18 au 20 septembre 2026',
        en: 'Event from 18 to 20 September 2026',
      },
    },
  ]
