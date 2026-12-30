import type { Localized } from '~/i18n/config'

import type { Photo } from './photos'

type Image = Omit<Photo, 'alt'>

export type Partner = {
  id: string
  name: string
  logo: Image
  /** Un texte par paragraphe. */
  text: readonly Localized[]
  photos: readonly Photo[]
}

function image(file: string, width: number, height: number): Image {
  return { src: `/images/partners/${file}.webp`, width, height }
}

/** Partenaires de la 4ᵉ édition, octobre 2026. */
export const partners: readonly Partner[] = [
  {
    id: 'bb-style',
    name: 'BB Style',
    logo: image('bb-style-logo', 500, 500),
    text: [
      {
        it: 'BB Style è un brand di moda artigianale, handmade e sostenibile afro-italiano.',
        fr: 'BB Style est une marque de mode afro-italienne artisanale, faite main et durable.',
        en: 'BB Style is an Afro-Italian fashion brand: handcrafted, handmade and sustainable.',
      },
      {
        it: 'È arte, storia, cultura, passione e condivisione. È un mondo a colori fatto di tessuti wax, stampe, pattern e fantasie con storie e significati. Nasce da un sogno e dal desiderio di portare attraverso la moda l’interculturalità, il cambiamento e un’altra visione del Made in Italy, portando la cultura afro in Italia e nel mondo.',
        fr: 'C’est de l’art, de l’histoire, de la culture, de la passion et du partage. C’est un monde en couleurs fait de tissus wax, d’imprimés et de motifs qui portent des histoires et du sens. La marque est née d’un rêve et de l’envie de porter par la mode l’interculturalité, le changement et une autre vision du Made in Italy, en faisant connaître la culture afro en Italie et dans le monde.',
        en: 'It is art, history, culture, passion and sharing. It is a world of colour made of wax fabrics, prints and patterns that carry stories and meaning. It was born from a dream, and from the wish to use fashion to bring interculturality, change and another vision of Made in Italy, taking Afro culture across Italy and the world.',
      },
      {
        it: 'Una condivisione che nasce da un mix tra cultura afro e occidentale e che si manifesta nei capi di abbigliamento e negli accessori che realizza.',
        fr: 'Un partage né du mélange entre culture afro et culture occidentale, qui s’exprime dans les vêtements et les accessoires que la marque réalise.',
        en: 'That sharing comes from a mix of Afro and Western culture, and shows in the clothes and accessories the brand makes.',
      },
    ],
    photos: [
      {
        ...image('bb-style-tailor', 900, 601),
        alt: {
          it: 'Un sarto al lavoro alla macchina da cucire, davanti a tessuti wax',
          fr: 'Un couturier à sa machine à coudre, devant des tissus wax',
          en: 'A tailor at a sewing machine in front of wax fabrics',
        },
      },
      {
        ...image('bb-style-outfits', 900, 698),
        alt: {
          it: 'Due persone con abiti in tessuto wax arancione e blu',
          fr: 'Deux personnes en tenues de tissu wax orange et bleu',
          en: 'Two people in orange and blue wax fabric outfits',
        },
      },
      {
        ...image('bb-style-bag', 600, 900),
        alt: {
          it: 'Una persona con cappello e borsa in tessuto stampato',
          fr: 'Une personne avec un chapeau et un sac en tissu imprimé',
          en: 'A person with a printed fabric hat and bag',
        },
      },
    ],
  },
  {
    id: 'neni-lab-crochet',
    name: 'Neni Lab Crochet',
    logo: image('neni-lab-logo', 324, 290),
    text: [
      {
        it: 'Ciao a tutti, sono Giulia. Benvenuti nel mio Lab: un posto fatto di colori, intrecci e fili ingarbugliati. Un po’ come la vita.',
        fr: 'Bonjour à toutes et à tous, je suis Giulia. Bienvenue dans mon Lab : un endroit fait de couleurs, de mailles et de fils emmêlés. Un peu comme la vie.',
        en: 'Hi everyone, I’m Giulia. Welcome to my Lab: a place made of colours, weaves and tangled threads. A bit like life.',
      },
      {
        it: 'Neni Lab Crochet nasce dall’esigenza di esprimere e dare forma alla mia creatività, che mi accompagna da sempre. Realizzo principalmente accessori in crochet, come berretti, cappelli e borse, ma sono sempre alla ricerca di nuove idee e sfide.',
        fr: 'Neni Lab Crochet est né du besoin d’exprimer et de donner forme à ma créativité, qui m’accompagne depuis toujours. Je réalise surtout des accessoires au crochet, comme des bonnets, des chapeaux et des sacs, mais je cherche sans cesse de nouvelles idées et de nouveaux défis.',
        en: 'Neni Lab Crochet grew out of a need to express and give shape to the creativity that has always been with me. I mostly make crochet accessories such as beanies, hats and bags, but I am always looking for new ideas and challenges.',
      },
      {
        it: 'Ogni prodotto è unico, artigianale e interamente fatto a mano.',
        fr: 'Chaque pièce est unique, artisanale et entièrement faite à la main.',
        en: 'Every piece is unique, handcrafted and made entirely by hand.',
      },
    ],
    photos: [
      {
        ...image('neni-lab-hat', 900, 898),
        alt: {
          it: 'Un cappello all’uncinetto a scacchi gialli e verdi',
          fr: 'Un chapeau au crochet à damier jaune et vert',
          en: 'A crochet hat with yellow and green checks',
        },
      },
      {
        ...image('neni-lab-bags', 532, 900),
        alt: {
          it: 'Due borse all’uncinetto, una fucsia e una arancione',
          fr: 'Deux sacs au crochet, un fuchsia et un orange',
          en: 'Two crochet bags, one fuchsia and one orange',
        },
      },
      {
        ...image('neni-lab-clutch', 748, 900),
        alt: {
          it: 'Una pochette fucsia all’uncinetto con paillettes',
          fr: 'Une pochette fuchsia au crochet, ornée de sequins',
          en: 'A fuchsia crochet clutch with sequins',
        },
      },
    ],
  },
  {
    id: 'sv-studio',
    name: 'SV Studio',
    logo: image('sv-studio-logo', 500, 358),
    text: [
      {
        it: 'Samuele Vaccari è un fotografo specializzato nella fotografia di danza e teatro e nella ritrattistica per ballerini. Attraverso il suo obiettivo racconta l’intensità dello spettacolo, cogliendo non solo ciò che accade sul palco, ma anche le emozioni, la passione e l’atmosfera che rendono ogni esibizione unica.',
        fr: 'Samuele Vaccari est photographe, avec pour spécialités la danse, le théâtre et le portrait de danseurs. Son objectif raconte l’intensité du spectacle : ce qui se passe sur scène, mais aussi les émotions, la passion et l’atmosphère qui rendent chaque représentation unique.',
        en: 'Samuele Vaccari is a photographer specialising in dance, theatre and portraits of dancers. Through the lens comes the intensity of the show: not only what happens on stage, but also the emotion, passion and atmosphere that make each performance unique.',
      },
      {
        it: 'Ha fotografato coreografi e compagnie di fama nazionale e internazionale, documentando con sensibilità e precisione il loro lavoro artistico. Per lui fotografare significa trasformare ogni istante in un ricordo autentico, capace di trasmettere tutta la magia della performance e valorizzare l’unicità e il talento di ogni artista.',
        fr: 'Il a photographié des chorégraphes et des compagnies de renommée nationale et internationale, en documentant leur travail avec sensibilité et précision. Pour lui, photographier, c’est faire de chaque instant un souvenir authentique, qui transmet la magie de la performance et met en valeur le talent unique de chaque artiste.',
        en: 'He has photographed choreographers and companies of national and international renown, documenting their work with sensitivity and precision. For him, photography means turning each moment into an authentic memory that conveys the magic of the performance and highlights each artist’s unique talent.',
      },
    ],
    photos: [
      {
        ...image('sv-studio-ballet', 600, 900),
        alt: {
          it: 'Una ballerina in tutù in una sala con lampadario',
          fr: 'Une ballerine en tutu dans un salon au grand lustre',
          en: 'A ballerina in a tutu in a room with a chandelier',
        },
      },
      {
        ...image('sv-studio-portrait', 600, 900),
        alt: {
          it: 'Ritratto di un danzatore accovacciato, in jeans e maglietta bianca',
          fr: 'Portrait d’un danseur accroupi, en jean et t-shirt blanc',
          en: 'Portrait of a crouching dancer in jeans and a white T-shirt',
        },
      },
      {
        ...image('sv-studio-ruins', 600, 900),
        alt: {
          it: 'Una danzatrice in bianco tra vecchi muri di pietra',
          fr: 'Une danseuse en blanc parmi de vieux murs de pierre',
          en: 'A dancer in white among old stone walls',
        },
      },
    ],
  },
  {
    id: 'yosoyo-brand',
    name: 'YOSOYO Brand',
    logo: image('yosoyo-logo', 500, 500),
    text: [
      {
        it: 'YOSOYO Brand è un marchio di moda artistica fondato da Marie Christiane Porcher, designer, danzatrice e direttrice creativa. Il suo universo nasce dall’incontro tra moda, danza e arti performative, trasformando ogni collezione in un’esperienza in cui il movimento è il punto di partenza.',
        fr: 'YOSOYO Brand est une marque de mode artistique fondée par Marie Christiane Porcher, designer, danseuse et directrice de création. Son univers naît de la rencontre entre la mode, la danse et les arts de la scène : chaque collection devient une expérience dont le mouvement est le point de départ.',
        en: 'YOSOYO Brand is an artistic fashion label founded by Marie Christiane Porcher, designer, dancer and creative director. Its world comes from the meeting of fashion, dance and performing arts, turning each collection into an experience that starts with movement.',
      },
      {
        it: 'Le creazioni di YOSOYO dialogano con l’identità, le radici culturali e l’incontro tra culture. Attraverso lo slow fashion, l’artigianato e la collaborazione con artisti di discipline diverse, il marchio propone un modo di creare che va oltre il semplice abito, trasformandolo in linguaggio, espressione e connessione.',
        fr: 'Les créations de YOSOYO dialoguent avec l’identité, les racines et la rencontre des cultures. Par la slow fashion, l’artisanat et la collaboration avec des artistes d’autres disciplines, la marque va au-delà du simple vêtement pour en faire un langage, une expression et un lien.',
        en: 'YOSOYO’s creations speak to identity, cultural roots and the meeting of cultures. Through slow fashion, craftsmanship and collaboration with artists from different disciplines, the label goes beyond the garment and turns it into language, expression and connection.',
      },
      {
        it: 'YOSOYO trasforma la passerella in una scena viva, dove modelli, danzatori, musica e design dialogano in un unico linguaggio. Ogni presentazione è una performance in cui il corpo e l’abito si incontrano per reinterpretare la bellezza attraverso l’autenticità, il movimento e la libertà di essere.',
        fr: 'YOSOYO fait du podium une scène vivante, où mannequins, danseurs, musique et design parlent une même langue. Chaque présentation est une performance où le corps et le vêtement se rencontrent pour réinterpréter la beauté par l’authenticité, le mouvement et la liberté d’être.',
        en: 'YOSOYO turns the catwalk into a living stage where models, dancers, music and design share one language. Each show is a performance in which body and garment meet to reinterpret beauty through authenticity, movement and the freedom to be.',
      },
      {
        it: 'Più che un marchio di moda, è un progetto artistico e culturale che celebra la diversità, la creatività e la forza dell’«IO SONO» come espressione di identità e comunità.',
        fr: 'Plus qu’une marque de mode, c’est un projet artistique et culturel qui célèbre la diversité, la créativité et la force du « JE SUIS » comme expression d’identité et de communauté.',
        en: 'More than a fashion label, it is an artistic and cultural project that celebrates diversity, creativity and the power of “I AM” as an expression of identity and community.',
      },
    ],
    photos: [
      {
        ...image('yosoyo-founder', 898, 900),
        alt: {
          it: 'Marie Christiane Porcher davanti a un mandala nero su fondo ocra',
          fr: 'Marie Christiane Porcher devant un mandala noir sur fond ocre',
          en: 'Marie Christiane Porcher in front of a black mandala on ochre',
        },
      },
      {
        ...image('yosoyo-stage', 900, 744),
        alt: {
          it: 'Tre persone danzano sul palco con completi YOSOYO colorati',
          fr: 'Trois personnes dansent sur scène en ensembles YOSOYO colorés',
          en: 'Three people dancing on stage in colourful YOSOYO outfits',
        },
      },
      {
        ...image('yosoyo-jump', 600, 900),
        alt: {
          it: 'Un danzatore in salto in una piazza con palme',
          fr: 'Un danseur en plein saut sur une place bordée de palmiers',
          en: 'A dancer mid-jump in a square lined with palm trees',
        },
      },
    ],
  },
]
