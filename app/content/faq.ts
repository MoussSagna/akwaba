import type { Localized } from '~/i18n/config'
import type { Page } from '~/i18n/paths'

export type Faq = {
  id: string
  question: Localized
  answer: Localized
  link?: { page: Page; section?: string; label: Localized }
}

/** Questions fréquentes, reprises du site d'origine. */
export const faqs: readonly Faq[] = [
  {
    id: 'advance',
    question: {
      it: 'È necessario acquistare il biglietto in anticipo?',
      fr: 'Faut-il acheter son billet à l’avance ?',
      en: 'Do I need to buy my ticket in advance?',
    },
    answer: {
      it: 'Lo consigliamo. Alcuni workshop hanno posti limitati: l’acquisto anticipato è il modo migliore per assicurarti il posto ai workshop e alle attività del festival.',
      fr: 'Nous le conseillons. Certains workshops ont un nombre de places limité : acheter à l’avance est le meilleur moyen d’avoir sa place aux workshops et aux activités du festival.',
      en: 'We recommend it. Some workshops have limited places, so buying in advance is the best way to secure your spot at the workshops and festival activities.',
    },
  },
  {
    id: 'on-site',
    question: {
      it: 'Posso acquistare i biglietti direttamente durante l’evento?',
      fr: 'Puis-je acheter des billets sur place ?',
      en: 'Can I buy tickets at the event?',
    },
    answer: {
      it: 'Sì, se ci sono ancora posti disponibili. Alcuni workshop potrebbero però raggiungere il sold out prima.',
      fr: 'Oui, s’il reste des places. Certains workshops peuvent toutefois être complets avant.',
      en: 'Yes, if places are still available. Some workshops may sell out beforehand, though.',
    },
  },
  {
    id: 'types',
    question: {
      it: 'Che tipi di ticket sono disponibili?',
      fr: 'Quels types de billets existe-t-il ?',
      en: 'What types of ticket are available?',
    },
    answer: {
      it: 'Diverse tipologie: accesso ai workshop, pass giornalieri o per l’intero weekend, accesso agli spettacoli e alle battle.',
      fr: 'Il y en a plusieurs : accès aux workshops, pass à la journée ou pour tout le week-end, accès aux spectacles et aux battles.',
      en: 'There are several: workshop access, day passes or full weekend passes, and access to shows and battles.',
    },
    link: {
      page: 'home',
      section: 'pass',
      label: { it: 'Vedi i pass', fr: 'Voir les pass', en: 'See the passes' },
    },
  },
  {
    id: 'levels',
    question: {
      it: 'Chi può partecipare ai workshop?',
      fr: 'Qui peut participer aux workshops ?',
      en: 'Who can take part in the workshops?',
    },
    answer: {
      it: 'I workshop sono aperti a tutti i livelli, da chi si avvicina per la prima volta alla danza afro fino ai ballerini più esperti. L’obiettivo di Akwaba è creare uno spazio inclusivo dove chiunque possa imparare, migliorare e condividere l’esperienza della danza.',
      fr: 'Les workshops sont ouverts à tous les niveaux, de la première découverte de la danse afro aux danseurs les plus expérimentés. Akwaba veut créer un espace inclusif où chaque personne peut apprendre, progresser et partager l’expérience de la danse.',
      en: 'The workshops are open to all levels, from people trying Afro dance for the first time to the most experienced dancers. Akwaba aims to create an inclusive space where anyone can learn, improve and share the experience of dance.',
    },
  },
  {
    id: 'professional',
    question: {
      it: 'Devo essere un ballerino professionista per partecipare?',
      fr: 'Faut-il être danseur professionnel pour participer ?',
      en: 'Do I have to be a professional dancer to take part?',
    },
    answer: {
      it: 'No. Akwaba è aperto sia a ballerini professionisti sia a appassionati e principianti. I workshop sono pensati per essere accessibili e stimolanti per diversi livelli di esperienza.',
      fr: 'Non. Akwaba est ouvert aux professionnels comme aux passionnés et aux débutants. Les workshops sont pensés pour être accessibles et stimulants à différents niveaux.',
      en: 'No. Akwaba is open to professional dancers as well as enthusiasts and beginners. The workshops are designed to be accessible and stimulating at different levels of experience.',
    },
  },
  {
    id: 'place',
    question: {
      it: 'Dove si svolge il festival?',
      fr: 'Où se déroule le festival ?',
      en: 'Where does the festival take place?',
    },
    answer: {
      it: 'In provincia di Reggio Emilia. La 4ª edizione si è tenuta al Centro Sportivo Futura di Cadelbosco di Sopra.',
      fr: 'Dans la province de Reggio Emilia, en Italie. La 4ᵉ édition s’est tenue au Centro Sportivo Futura, à Cadelbosco di Sopra.',
      en: 'In the province of Reggio Emilia, Italy. The 4th edition was held at Centro Sportivo Futura in Cadelbosco di Sopra.',
    },
    link: {
      page: 'lineUp',
      section: 'programme',
      label: {
        it: 'Vedi il programma',
        fr: 'Voir le programme',
        en: 'See the programme',
      },
    },
  },
  {
    id: 'spectator',
    question: {
      it: 'Posso partecipare solo come spettatore?',
      fr: 'Puis-je venir seulement en spectateur ?',
      en: 'Can I come just to watch?',
    },
    answer: {
      it: 'Sì. Anche senza partecipare ai workshop è possibile vivere l’esperienza del festival assistendo a spettacoli, battle e momenti di condivisione culturale.',
      fr: 'Oui. Même sans suivre de workshop, vous pouvez vivre le festival en assistant aux spectacles, aux battles et aux moments de partage culturel.',
      en: 'Yes. Even without joining a workshop, you can enjoy the festival by attending shows, battles and moments of cultural sharing.',
    },
  },
  {
    id: 'merchandising',
    question: {
      it: 'È possibile acquistare il merchandising ufficiale?',
      fr: 'Peut-on acheter des produits officiels ?',
      en: 'Can I buy official merchandise?',
    },
    answer: {
      it: 'Il merchandising ufficiale di Akwaba sarà presto disponibile, con articoli pensati per rappresentare lo spirito del festival e la sua community. Potrà essere acquistato online e durante l’evento, fino a esaurimento scorte.',
      fr: 'Les produits officiels d’Akwaba seront bientôt disponibles, avec des articles qui représentent l’esprit du festival et sa communauté. Ils pourront être achetés en ligne et pendant l’événement, dans la limite des stocks.',
      en: 'Official Akwaba merchandise is coming soon, with items designed to represent the spirit of the festival and its community. It may be sold online and at the event, while stocks last.',
    },
  },
  {
    id: 'partner',
    question: {
      it: 'Posso collaborare con Akwaba o diventare partner?',
      fr: 'Puis-je collaborer avec Akwaba ou devenir partenaire ?',
      en: 'Can I collaborate with Akwaba or become a partner?',
    },
    answer: {
      it: 'Siamo sempre aperti a nuove collaborazioni con artisti, brand, associazioni e realtà culturali che condividono i valori del festival. Scrivici con il modulo di questa pagina.',
      fr: 'Nous sommes toujours ouverts à de nouvelles collaborations avec des artistes, des marques, des associations et des acteurs culturels qui partagent les valeurs du festival. Écrivez-nous avec le formulaire de cette page.',
      en: 'We are always open to new collaborations with artists, brands, associations and cultural organisations that share the festival’s values. Write to us using the form on this page.',
    },
    link: {
      page: 'partners',
      label: {
        it: 'Scopri i partner 2026',
        fr: 'Découvrir les partenaires 2026',
        en: 'Meet the 2026 partners',
      },
    },
  },
  {
    id: 'updates',
    question: {
      it: 'Dove posso seguire gli aggiornamenti sull’evento?',
      fr: 'Où suivre l’actualité du festival ?',
      en: 'Where can I follow festival updates?',
    },
    answer: {
      it: 'Sui nostri canali ufficiali Instagram, Facebook e YouTube. Pubblichiamo aggiornamenti su artisti, programma, workshop e contenuti esclusivi del festival.',
      fr: 'Sur nos comptes officiels Instagram, Facebook et YouTube. Nous y publions des nouvelles des artistes, du programme et des workshops, et des contenus exclusifs.',
      en: 'On our official Instagram, Facebook and YouTube channels, where we post updates on artists, the programme and workshops, plus exclusive festival content.',
    },
  },
]
