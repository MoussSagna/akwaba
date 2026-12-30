import type { Localized } from '~/i18n/config'

import type { Photo } from './photos'

export type PressArticle = {
  /** Sert aussi d'ancre dans la page. */
  id: string
  title: Localized
  date: Localized
  photo: Photo
  sections: readonly { title?: Localized; text: Localized }[]
  related: { id: string; label: Localized }
}

/** Articles publiés par le festival. L'italien est le texte d'origine. */
export const press: readonly PressArticle[] = [
  {
    id: 'parata-out-of-control',
    title: {
      it: 'Akwaba Festival guida la parata urbana di Out of Control per le strade di Modena',
      fr: 'Akwaba Festival mène la parade urbaine d’Out of Control dans les rues de Modène',
      en: 'Akwaba Festival leads the Out of Control street parade through Modena',
    },
    date: {
      it: 'Evento del 19 settembre 2026',
      fr: 'Événement du 19 septembre 2026',
      en: 'Event on 19 September 2026',
    },
    photo: {
      src: '/images/press/parade.webp',
      width: 1024,
      height: 683,
      alt: {
        it: 'Un costume di frange colorate e un percussionista in strada',
        fr: 'Un costume à franges colorées et un percussionniste dans la rue',
        en: 'A costume of colourful fringes and a drummer in the street',
      },
    },
    sections: [
      {
        text: {
          it: 'Sabato 19 settembre 2026, alle 19.00, il centro storico di Modena si è trasformato in un percorso di musica e movimento. AKWABA Festival Afro Dance & Culture Workshop ha guidato la parata urbana di Out of Control, il momento in cui la mostra dedicata a KINACT è uscita dalle sale di Studio Tape per incontrare la città.',
          fr: 'Samedi 19 septembre 2026, à 19 h, le centre historique de Modène est devenu un parcours de musique et de mouvement. AKWABA Festival Afro Dance & Culture Workshop a mené la parade urbaine d’Out of Control, le moment où l’exposition consacrée à KINACT est sortie des salles de Studio Tape pour aller à la rencontre de la ville.',
          en: 'On Saturday 19 September 2026 at 7 pm, Modena’s historic centre became a route of music and movement. AKWABA Festival Afro Dance & Culture Workshop led the Out of Control street parade, the moment when the exhibition devoted to KINACT left the rooms of Studio Tape to meet the city.',
        },
      },
      {
        title: { it: 'Il percorso', fr: 'Le parcours', en: 'The route' },
        text: {
          it: 'La parata è partita da Studio Tape, in via Carteria 60, sede della mostra. Ha percorso la Via Emilia e Piazza Grande ed è poi tornata al punto di partenza. Il corteo ha rappresentato un’occasione di interazione diretta con il pubblico, coinvolgendo le persone in diversi momenti di partecipazione attiva attraverso danze collettive. A condurre il corteo è stato Manu Ange, coreografo e fondatore di AKWABA Festival.',
          fr: 'La parade est partie de Studio Tape, via Carteria 60, où se tenait l’exposition. Elle a suivi la Via Emilia et la Piazza Grande avant de revenir à son point de départ. Le cortège a permis un échange direct avec le public, invité à plusieurs reprises à participer par des danses collectives. Il était conduit par Manu Ange, chorégraphe et fondateur d’AKWABA Festival.',
          en: 'The parade set off from Studio Tape at via Carteria 60, home of the exhibition. It followed the Via Emilia and Piazza Grande, then returned to its starting point. The procession interacted directly with the public, drawing people in at several points through collective dances. It was led by Manu Ange, choreographer and founder of AKWABA Festival.',
        },
      },
      {
        title: {
          it: 'Suoni, costumi e maschere',
          fr: 'Sons, costumes et masques',
          en: 'Sounds, costumes and masks',
        },
        text: {
          it: 'La parata si è ispirata alle sonorità africane tradizionali e contemporanee, a partire da quelle dell’album Kinshasa in Action di KINACT. Ad accompagnare il corteo sono state le poliritmie e le sonorità urbane africane curate da DJ Vanesss, che ne hanno animato il percorso e sostenuto l’energia. I ballerini hanno eseguito coreografie indossando costumi upcycled realizzati da Daliora, il brand della fashion designer Dalila Celli. Maschere e bandiere, create da Vuoto Collettivo, Decor.osa e Francesco Scacchetti, hanno accompagnato i partecipanti lungo il percorso. Coreografie a cura di Manu Ange.',
          fr: 'La parade s’est inspirée des sonorités africaines traditionnelles et contemporaines, à commencer par celles de l’album Kinshasa in Action de KINACT. Les polyrythmies et les sons urbains africains choisis par DJ Vanesss ont animé le parcours et porté son énergie. Les danseurs ont interprété des chorégraphies en costumes upcyclés réalisés par Daliora, la marque de la créatrice Dalila Celli. Des masques et des drapeaux créés par Vuoto Collettivo, Decor.osa et Francesco Scacchetti ont accompagné les participants. Chorégraphies de Manu Ange.',
          en: 'The parade drew on traditional and contemporary African sounds, starting with KINACT’s album Kinshasa in Action. African polyrhythms and urban sounds curated by DJ Vanesss drove the procession and kept its energy up. The dancers performed in upcycled costumes made by Daliora, the brand of fashion designer Dalila Celli. Masks and flags created by Vuoto Collettivo, Decor.osa and Francesco Scacchetti accompanied participants along the way. Choreography by Manu Ange.',
        },
      },
      {
        title: {
          it: 'Un’esperienza collettiva',
          fr: 'Une expérience collective',
          en: 'A collective experience',
        },
        text: {
          it: 'Come nelle processioni fotografate da KINACT a Kinshasa, la parata ha reso il pubblico parte attiva: musica, danza e partecipazione hanno trasformato per qualche ora lo spazio urbano in un luogo di incontro e ascolto condiviso. Alla fine del percorso, la serata è continuata a Studio Tape con il DJ set a cura di MÖNINGA.',
          fr: 'Comme dans les processions photographiées par KINACT à Kinshasa, la parade a donné au public un rôle actif : la musique, la danse et la participation ont fait de l’espace urbain, pendant quelques heures, un lieu de rencontre et d’écoute partagée. La soirée s’est ensuite poursuivie à Studio Tape avec un DJ set proposé par MÖNINGA.',
          en: 'As in the processions photographed by KINACT in Kinshasa, the parade gave the public an active role: for a few hours, music, dance and participation turned the city into a place of encounter and shared listening. The evening then continued at Studio Tape with a DJ set by MÖNINGA.',
        },
      },
      {
        title: {
          it: 'Cos’è AKWABA Festival',
          fr: 'Qu’est-ce qu’AKWABA Festival',
          en: 'What is AKWABA Festival',
        },
        text: {
          it: 'AKWABA Festival è un progetto multidisciplinare dedicato alla danza, alla musica e alle pratiche culturali afro-diasporiche. Sviluppa workshop, performance e momenti di scambio culturale, coinvolgendo artisti e comunità.',
          fr: 'AKWABA Festival est un projet pluridisciplinaire consacré à la danse, à la musique et aux pratiques culturelles afro-diasporiques. Il développe des workshops, des performances et des moments d’échange culturel avec des artistes et des communautés.',
          en: 'AKWABA Festival is a multidisciplinary project devoted to dance, music and Afro-diasporic cultural practices. It develops workshops, performances and cultural exchange, involving artists and communities.',
        },
      },
    ],
    related: {
      id: 'mostra-kinact',
      label: {
        it: 'La mostra che ha dato origine alla parata',
        fr: 'L’exposition à l’origine de la parade',
        en: 'The exhibition behind the parade',
      },
    },
  },
  {
    id: 'mostra-kinact',
    title: {
      it: 'Out of Control: la mostra di KINACT a Studio Tape per il festivalfilosofia 2026',
      fr: 'Out of Control : l’exposition de KINACT à Studio Tape pour festivalfilosofia 2026',
      en: 'Out of Control: the KINACT exhibition at Studio Tape for festivalfilosofia 2026',
    },
    date: {
      it: 'Evento dal 18 al 20 settembre 2026',
      fr: 'Événement du 18 au 20 septembre 2026',
      en: 'Event from 18 to 20 September 2026',
    },
    photo: {
      src: '/images/press/kinact.webp',
      width: 1080,
      height: 1080,
      alt: {
        it: 'Mosaico di costumi KINACT fatti con materiali di recupero',
        fr: 'Mosaïque de costumes KINACT en matériaux de récupération',
        en: 'Mosaic of KINACT costumes made from salvaged materials',
      },
    },
    sections: [
      {
        text: {
          it: 'Dal 18 al 20 settembre 2026, Studio Tape, in via Carteria 60 a Modena, è diventato lo spazio di Out of Control – Pratiche trasformative tra Kinshasa e Modena, la mostra dedicata a KINACT, collettivo artistico e performativo di Kinshasa. L’iniziativa si è svolta all’interno di festivalfilosofia 2026, dedicato al tema del caos.',
          fr: 'Du 18 au 20 septembre 2026, Studio Tape, via Carteria 60 à Modène, a accueilli Out of Control – Pratiche trasformative tra Kinshasa e Modena, l’exposition consacrée à KINACT, collectif artistique et performatif de Kinshasa. L’événement faisait partie de festivalfilosofia 2026, dont le thème était le chaos.',
          en: 'From 18 to 20 September 2026, Studio Tape at via Carteria 60 in Modena hosted Out of Control – Pratiche trasformative tra Kinshasa e Modena, the exhibition devoted to KINACT, an art and performance collective from Kinshasa. It was part of festivalfilosofia 2026, whose theme was chaos.',
        },
      },
      {
        title: {
          it: 'KINACT e le immagini in mostra',
          fr: 'KINACT et les images exposées',
          en: 'KINACT and the images on show',
        },
        text: {
          it: 'KINACT è stato fondato nel 2015 a Kinshasa, nella Repubblica Democratica del Congo, da Eddy Ekete e Aude Bertrand. Il collettivo lavora con parate, sculture indossabili, installazioni e pratiche sonore, trasformando lo spazio pubblico in un teatro vivente. Le fotografie esposte documentano processioni urbane danzanti, maschere e costumi costruiti con materiali di recupero come bottiglie, pneumatici, fili metallici, plastica e detriti. Lo scarto diventa così simbolo di trasformazione e rituale.',
          fr: 'KINACT a été fondé en 2015 à Kinshasa, en République démocratique du Congo, par Eddy Ekete et Aude Bertrand. Le collectif travaille avec des parades, des sculptures à porter, des installations et des pratiques sonores, et fait de l’espace public un théâtre vivant. Les photographies exposées montrent des processions urbaines dansées, des masques et des costumes faits de matériaux de récupération : bouteilles, pneus, fils métalliques, plastique et débris. Le déchet devient ainsi symbole de transformation et de rituel.',
          en: 'KINACT was founded in 2015 in Kinshasa, Democratic Republic of the Congo, by Eddy Ekete and Aude Bertrand. The collective works with parades, wearable sculptures, installations and sound, turning public space into living theatre. The photographs on show document dancing street processions, masks and costumes built from salvaged materials such as bottles, tyres, wire, plastic and debris. Waste becomes a symbol of transformation and ritual.',
        },
      },
      {
        title: {
          it: 'Un allestimento tra Kinshasa e Occidente',
          fr: 'Une scénographie entre Kinshasa et l’Occident',
          en: 'A display between Kinshasa and the West',
        },
        text: {
          it: 'La mostra, con la curatela di Chiara Ascari, è stata promossa da MÖNINGA, organizzazione attiva soprattutto in Congo, in collaborazione con Mondo Barrio APS, Studio Tape e Vuoto Collettivo. L’allestimento di Vuoto ha messo in dialogo le pratiche di KINACT con una riflessione critica occidentale sullo scarto e sulle sue potenzialità generative, in un percorso in cui attivismo e performance si intrecciano.',
          fr: 'L’exposition, dont Chiara Ascari assurait le commissariat, a été portée par MÖNINGA, organisation active surtout au Congo, en collaboration avec Mondo Barrio APS, Studio Tape et Vuoto Collettivo. La scénographie de Vuoto a fait dialoguer les pratiques de KINACT avec une réflexion critique occidentale sur le déchet et son potentiel créateur, dans un parcours où se mêlent activisme et performance.',
          en: 'Curated by Chiara Ascari, the exhibition was promoted by MÖNINGA, an organisation active mainly in Congo, in collaboration with Mondo Barrio APS, Studio Tape and Vuoto Collettivo. Vuoto’s display set KINACT’s practices in dialogue with a critical Western reflection on waste and its generative potential, along a route where activism and performance intertwine.',
        },
      },
      {
        title: {
          it: 'Tre giorni di programma',
          fr: 'Trois jours de programme',
          en: 'A three-day programme',
        },
        text: {
          it: 'Venerdì 18 la mostra si è aperta alle 18.00 con la presentazione del progetto alla presenza della curatrice. Sabato 19 e domenica 20 è rimasta visitabile dalle 11.00 alle 21.00. Sabato sera, dopo la parata, il DJ set a cura di MÖNINGA ha animato Studio Tape fino a mezzanotte. Domenica alle 18.00 il programma si è chiuso con la proiezione del docu-film e la listening session di Kinshasa in Action, album di KINACT del 2026 distribuito da Nyege Nyege Tapes.',
          fr: 'Vendredi 18, l’exposition a ouvert à 18 h avec la présentation du projet, en présence de la commissaire. Samedi 19 et dimanche 20, elle se visitait de 11 h à 21 h. Samedi soir, après la parade, le DJ set proposé par MÖNINGA a animé Studio Tape jusqu’à minuit. Dimanche à 18 h, le programme s’est achevé avec la projection du docu-film et l’écoute de Kinshasa in Action, album de KINACT sorti en 2026 et distribué par Nyege Nyege Tapes.',
          en: 'On Friday 18 the exhibition opened at 6 pm with a presentation of the project attended by the curator. On Saturday 19 and Sunday 20 it was open from 11 am to 9 pm. On Saturday night, after the parade, a DJ set by MÖNINGA kept Studio Tape going until midnight. On Sunday at 6 pm the programme closed with a screening of the docu-film and a listening session of Kinshasa in Action, KINACT’s 2026 album distributed by Nyege Nyege Tapes.',
        },
      },
      {
        title: {
          it: 'Il ruolo di AKWABA Festival',
          fr: 'Le rôle d’AKWABA Festival',
          en: 'AKWABA Festival’s role',
        },
        text: {
          it: 'AKWABA Festival ha partecipato al progetto guidando la parata urbana del sabato, che ha portato fuori dalle sale della mostra i linguaggi e le pratiche raccontati dalle fotografie.',
          fr: 'AKWABA Festival a participé au projet en menant la parade urbaine du samedi, qui a porté hors des salles les langages et les pratiques racontés par les photographies.',
          en: 'AKWABA Festival took part by leading Saturday’s street parade, which carried the languages and practices shown in the photographs out of the exhibition rooms.',
        },
      },
      {
        text: {
          it: 'Il progetto è stato realizzato da MÖNINGA, in collaborazione con Mondo Barrio APS, Studio Tape, Vuoto Collettivo, Daliora, Decor.osa, Francesco Scacchetti e Cantine Francesco Vezzelli, per festivalfilosofia 2026 – CAOS.',
          fr: 'Le projet a été réalisé par MÖNINGA, en collaboration avec Mondo Barrio APS, Studio Tape, Vuoto Collettivo, Daliora, Decor.osa, Francesco Scacchetti et Cantine Francesco Vezzelli, pour festivalfilosofia 2026 – CAOS.',
          en: 'The project was produced by MÖNINGA in collaboration with Mondo Barrio APS, Studio Tape, Vuoto Collettivo, Daliora, Decor.osa, Francesco Scacchetti and Cantine Francesco Vezzelli, for festivalfilosofia 2026 – CAOS.',
        },
      },
    ],
    related: {
      id: 'parata-out-of-control',
      label: {
        it: 'La parata guidata da Akwaba',
        fr: 'La parade menée par Akwaba',
        en: 'The parade led by Akwaba',
      },
    },
  },
]
