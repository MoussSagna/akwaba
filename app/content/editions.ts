import type { Localized } from '~/i18n/config'

import { photos, type Photo } from './photos'

export const thirdEdition: {
  stats: readonly { value: string; label: Localized }[]
  photos: readonly Photo[]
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
    photos.battle,
    photos.dinner,
    photos.applause,
    photos.audience,
    photos.break,
    photos.teaching,
    photos.mirrors,
    photos.motion,
    photos['food-truck'],
    photos.friends,
    photos.pointing,
    photos.cheering,
    photos['dinner-room'],
    photos.smile,
    photos['table-laugh'],
    photos.guest,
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

/** Autres photos publiées par le festival, sans édition précisée. */
export const festivalPhotos: readonly Photo[] = [
  photos.handstand,
  photos.show,
  photos.circle,
  photos.troupe,
  photos['big-class'],
  photos.leap,
  photos.flag,
  photos.drums,
  photos.solo,
  photos['stage-group'],
  photos['striped-trousers'],
  photos['raised-hands'],
  photos['yellow-hat'],
  photos.crew,
  photos.gym,
  photos.joy,
  photos.girls,
  photos.host,
  photos['class-photo'],
  photos['orange-lanyard'],
  photos['yellow-shirt'],
  photos['white-t-shirt'],
]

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
