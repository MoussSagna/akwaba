import type { Localized } from '~/i18n/config'

export type Photo = {
  src: string
  width: number
  height: number
  alt: Localized
}

function photo(
  file: string,
  width: number,
  height: number,
  alt: Localized,
): Photo {
  return { src: `/images/festival/${file}.webp`, width, height, alt }
}

/** Photos du festival, reprises du site actuel. */
export const photos = {
  handstand: photo('handstand', 667, 1000, {
    it: 'Un danzatore in verticale su una mano davanti al pubblico',
    fr: 'Un danseur en équilibre sur une main devant le public',
    en: 'A dancer balancing on one hand in front of the audience',
  }),
  duo: photo('duo', 1000, 667, {
    it: 'Due persone provano un passo di danza',
    fr: 'Deux personnes répètent un pas de danse',
    en: 'Two people practising a dance step',
  }),
  'big-class': photo('big-class', 1024, 683, {
    it: 'Un insegnante sul palco davanti a una grande classe',
    fr: 'Un enseignant sur scène devant une grande classe',
    en: 'A teacher on stage in front of a large class',
  }),
  drums: photo('drums', 667, 1000, {
    it: 'Una danzatrice di spalle davanti a due percussionisti',
    fr: 'Une danseuse de dos devant deux percussionnistes',
    en: 'A dancer seen from behind, facing two drummers',
  }),
  'raised-hands': photo('raised-hands', 1024, 1536, {
    it: 'Il pubblico con le mani alzate davanti al palco',
    fr: 'Le public, mains levées, devant la scène',
    en: 'The audience with raised hands in front of the stage',
  }),
  circle: photo('circle', 1000, 658, {
    it: 'Tre danzatori in mezzo a un cerchio di persone',
    fr: 'Trois danseurs au milieu d’un cercle de personnes',
    en: 'Three dancers in the middle of a circle of people',
  }),
  't-shirt': photo('t-shirt', 1000, 658, {
    it: 'Una persona di spalle con la maglietta Akwaba',
    fr: 'Une personne de dos avec le t-shirt Akwaba',
    en: 'A person seen from behind wearing the Akwaba T-shirt',
  }),
  mirrors: photo('mirrors', 1000, 667, {
    it: 'Una lezione di danza davanti agli specchi',
    fr: 'Un cours de danse devant les miroirs',
    en: 'A dance class in front of the mirrors',
  }),
  teaching: photo('teaching', 667, 1000, {
    it: 'Un’insegnante mostra un movimento alla classe',
    fr: 'Une enseignante montre un mouvement à la classe',
    en: 'A teacher showing a move to the class',
  }),
  battle: photo('battle', 1000, 667, {
    it: 'Due danzatori faccia a faccia durante la battle',
    fr: 'Deux danseurs face à face pendant la battle',
    en: 'Two dancers face to face during the battle',
  }),
  'food-truck': photo('food-truck', 1000, 667, {
    it: 'Due persone cucinano in un food truck',
    fr: 'Deux personnes cuisinent dans un food truck',
    en: 'Two people cooking in a food truck',
  }),
  pointing: photo('pointing', 667, 1000, {
    it: 'Un uomo sorride e indica l’obiettivo',
    fr: 'Un homme sourit et pointe l’objectif du doigt',
    en: 'A man smiling and pointing at the camera',
  }),
  dinner: photo('dinner', 1000, 667, {
    it: 'Una tavolata alla cena del festival',
    fr: 'Une tablée au dîner du festival',
    en: 'A table at the festival dinner',
  }),
  cheering: photo('cheering', 667, 1000, {
    it: 'Tre spettatori applaudono e gridano',
    fr: 'Trois personnes du public applaudissent et crient',
    en: 'Three people in the audience clapping and cheering',
  }),
  smile: photo('smile', 658, 1000, {
    it: 'Una danzatrice sorride durante una lezione',
    fr: 'Une personne sourit en dansant pendant un cours',
    en: 'A dancer smiling during a class',
  }),
  applause: photo('applause', 667, 1000, {
    it: 'Il pubblico applaude nella penombra',
    fr: 'Le public applaudit dans la pénombre',
    en: 'The audience clapping in the half-light',
  }),
  break: photo('break', 1000, 667, {
    it: 'Una pausa tra amiche, sedute sul pavimento della palestra',
    fr: 'Une pause entre amies, assises sur le sol du gymnase',
    en: 'Friends taking a break, sitting on the gym floor',
  }),
  'table-laugh': photo('table-laugh', 667, 1000, {
    it: 'Risate a tavola durante la cena',
    fr: 'Des rires à table pendant le dîner',
    en: 'Laughter at the table during dinner',
  }),
  guest: photo('guest', 667, 1000, {
    it: 'Un ospite sorride a tavola',
    fr: 'Un convive sourit à table',
    en: 'A guest smiling at the table',
  }),
  motion: photo('motion', 1000, 817, {
    it: 'Due danzatori in movimento sotto luci colorate',
    fr: 'Deux danseurs en mouvement sous des lumières colorées',
    en: 'Two dancers in motion under coloured lights',
  }),
  friends: photo('friends', 1000, 667, {
    it: 'Quattro amiche in posa durante la serata',
    fr: 'Quatre amies prennent la pose pendant la soirée',
    en: 'Four friends posing during the evening',
  }),
  audience: photo('audience', 1000, 666, {
    it: 'Il pubblico riunito intorno al palco',
    fr: 'Le public réuni autour de la scène',
    en: 'The audience gathered around the stage',
  }),
  'dinner-room': photo('dinner-room', 1000, 666, {
    it: 'La sala durante la cena del festival',
    fr: 'La salle pendant le dîner du festival',
    en: 'The room during the festival dinner',
  }),
  leap: photo('leap', 667, 1000, {
    it: 'Due danzatori saltano al ritmo dei tamburi',
    fr: 'Deux danseurs bondissent au son des tambours',
    en: 'Two dancers leaping to the sound of drums',
  }),
  solo: photo('solo', 667, 1000, {
    it: 'Un danzatore si esibisce davanti al pubblico seduto',
    fr: 'Un danseur se produit devant le public assis',
    en: 'A dancer performing in front of a seated audience',
  }),
  flag: photo('flag', 1000, 667, {
    it: 'Una classe balla intorno a una bandiera del Camerun',
    fr: 'Une classe danse autour d’un drapeau du Cameroun',
    en: 'A class dancing around a Cameroonian flag',
  }),
  gym: photo('gym', 1000, 667, {
    it: 'Decine di persone ballano insieme in palestra',
    fr: 'Des dizaines de personnes dansent ensemble dans le gymnase',
    en: 'Dozens of people dancing together in the gym',
  }),
  host: photo('host', 667, 1000, {
    it: 'Un presentatore parla al microfono',
    fr: 'Un animateur parle au micro',
    en: 'A host speaking into the microphone',
  }),
  'yellow-hat': photo('yellow-hat', 1000, 667, {
    it: 'Un insegnante guida la lezione dal palco',
    fr: 'Un enseignant mène le cours depuis la scène',
    en: 'A teacher leading the class from the stage',
  }),
  'stage-group': photo('stage-group', 1000, 667, {
    it: 'Un gruppo si esibisce sul palco',
    fr: 'Un groupe se produit sur scène',
    en: 'A group performing on stage',
  }),
  'yellow-shirt': photo('yellow-shirt', 667, 1000, {
    it: 'Un insegnante balla con la sua classe',
    fr: 'Un enseignant danse avec sa classe',
    en: 'A teacher dancing with the class',
  }),
  'orange-lanyard': photo('orange-lanyard', 667, 1000, {
    it: 'Un danzatore al centro di un gruppo sorridente',
    fr: 'Un danseur au centre d’un groupe souriant',
    en: 'A dancer at the centre of a smiling group',
  }),
  'class-photo': photo('class-photo', 1000, 667, {
    it: 'Una classe in posa dopo la lezione',
    fr: 'Une classe pose après le cours',
    en: 'A class posing after the lesson',
  }),
  'striped-trousers': photo('striped-trousers', 667, 1000, {
    it: 'Una danzatrice durante un workshop',
    fr: 'Une danseuse pendant un workshop',
    en: 'A dancer during a workshop',
  }),
  show: photo('show', 1000, 667, {
    it: 'Un gruppo di danzatori avanza sul palco',
    fr: 'Un groupe de danseurs avance sur scène',
    en: 'A group of dancers moving across the stage',
  }),
  crafts: photo('crafts', 667, 1000, {
    it: 'Bracciali di perline e borse artigianali',
    fr: 'Bracelets de perles et sacs artisanaux',
    en: 'Beaded bracelets and handmade bags',
  }),
  'white-t-shirt': photo('white-t-shirt', 667, 1000, {
    it: 'Una danzatrice si esibisce davanti al pubblico',
    fr: 'Une danseuse se produit devant le public',
    en: 'A dancer performing in front of the audience',
  }),
  joy: photo('joy', 667, 1000, {
    it: 'Un danzatore con le braccia al cielo',
    fr: 'Un danseur les bras levés vers le ciel',
    en: 'A dancer with arms raised to the sky',
  }),
  girls: photo('girls', 667, 1000, {
    it: 'Una danzatrice con le mani sul cuore durante una lezione',
    fr: 'Une danseuse, les mains sur le cœur, pendant un cours',
    en: 'A dancer with hands on her heart during a class',
  }),
  crew: photo('crew', 667, 1000, {
    it: 'Un danzatore sfida la crew avversaria',
    fr: 'Un danseur défie le crew adverse',
    en: 'A dancer challenging the opposing crew',
  }),
  troupe: photo('troupe', 1000, 667, {
    it: 'Una compagnia di danza tradizionale sul palco',
    fr: 'Une troupe de danse traditionnelle sur scène',
    en: 'A traditional dance company on stage',
  }),
}
