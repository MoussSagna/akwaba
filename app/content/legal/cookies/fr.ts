import type { CookiesSections } from './sections'

/** Traduction du texte italien, à faire relire par le festival. */
export const cookiesFr: CookiesSections = {
  introduction: {
    title: 'Introduction',
    blocks: [
      'Le présent document décrit la politique relative aux cookies du site web www.akwabafestival.it, géré par l’association DESTINATION WEST AFRICA APS, dont le siège est Viale Caduti Guerra di Liberazione n. 312, 00128 Rome, Italie (ci-après « le responsable du traitement »).',
      'Conformément au règlement (UE) 2016/679 (RGPD), au décret législatif italien 196/2003 (code de la protection des données) et aux lignes directrices de l’autorité italienne de protection des données (Garante) en matière de cookies, le présent document informe l’utilisateur de l’emploi des cookies et des technologies de suivi sur le site.',
    ],
  },
  definition: {
    title: 'Que sont les cookies ?',
    blocks: [
      'Les cookies sont de petits fichiers texte que les sites web visités par l’utilisateur envoient à son appareil (ordinateur, tablette, smartphone), où ils sont enregistrés pour être ensuite retransmis à ces mêmes sites lors de la visite suivante.',
      'Les cookies permettent au site de reconnaître le navigateur de l’utilisateur et de mémoriser certaines informations. On distingue :',
      {
        rows: [
          [
            'Cookies de session',
            'ils s’effacent automatiquement à la fermeture du navigateur ;',
          ],
          [
            'Cookies persistants',
            'ils restent enregistrés sur l’appareil pendant une durée déterminée ou jusqu’à leur suppression manuelle ;',
          ],
          ['Cookies internes', 'déposés par le site visité ;'],
          [
            'Cookies tiers',
            'déposés par des domaines autres que le site visité.',
          ],
        ],
      },
    ],
  },
  types: {
    title: 'Types de cookies utilisés',
    blocks: [
      { heading: '3.1 Cookies techniques et strictement nécessaires' },
      'Ces cookies sont indispensables au bon fonctionnement du site et ne requièrent pas le consentement de l’utilisateur, au sens de l’art. 122 du décret législatif italien 196/2003.',
      {
        rows: [
          [
            'Cookies de session WordPress',
            'gestion de l’authentification et des préférences de navigation ;',
          ],
          [
            'Cookies WooCommerce',
            'gestion du panier et du processus de paiement ;',
          ],
          [
            'Cookies de sécurité (Really Simple Security)',
            'protection contre les accès non autorisés et les attaques informatiques ;',
          ],
          [
            'Cookies Complianz',
            'enregistrement des préférences de consentement aux cookies ;',
          ],
          [
            'Cookies Aruba HiSpeed Cache',
            'optimisation des performances et de la vitesse de chargement du site.',
          ],
        ],
      },
      { heading: '3.2 Cookies analytiques' },
      'Avec le consentement de l’utilisateur, nous employons des outils d’analyse pour comprendre comment les utilisateurs interagissent avec le site :',
      {
        rows: [
          [
            'Google Analytics (via Site Kit by Google)',
            'recueille des données agrégées et anonymes sur les visites, les pages vues et la provenance du trafic. Les données sont traitées sous forme agrégée et anonymisée. Durée : jusqu’à 2 ans.',
          ],
        ],
      },
      { heading: '3.3 Cookies de marketing et de profilage' },
      'Avec le consentement explicite de l’utilisateur, nous pourrions utiliser des cookies à des fins de marketing. À l’heure actuelle, le site n’utilise pas de cookies de profilage propres. Les éventuels cookies tiers à but publicitaire seront indiqués dans le bandeau cookies.',
      { heading: '3.4 Cookies tiers' },
      'Le site intègre des services tiers qui peuvent déposer leurs propres cookies :',
      {
        rows: [
          [
            'Stripe',
            'traitement sécurisé des paiements. Cookies nécessaires à la réalisation des transactions ;',
          ],
          ['Google Maps', 'affichage de cartes interactives ;'],
          ['Google Fonts', 'chargement de polices de caractères ;'],
          ['Slider Revolution', 'contenus multimédias interactifs ;'],
          ['WP Mail SMTP', 'gestion des emails transactionnels.'],
        ],
      },
      'Le responsable du traitement n’a pas de contrôle direct sur les cookies déposés par ces services. Nous vous invitons à consulter les politiques de confidentialité de ces fournisseurs.',
    ],
  },
  consent: {
    title: 'Gestion du consentement',
    blocks: [
      'Lors du premier accès au site, un bandeau cookies (géré par le plugin Complianz) s’affiche et permet à l’utilisateur de :',
      {
        list: [
          'Accepter tous les cookies ;',
          'Refuser les cookies non nécessaires ;',
          'Personnaliser ses préférences par catégorie.',
        ],
      },
      'Le consentement donné peut être retiré à tout moment par le lien « Impostazioni cookie » (paramètres des cookies) présent dans le pied de page du site ou par les réglages du navigateur.',
    ],
  },
  browser: {
    title: 'Désactiver les cookies dans le navigateur',
    blocks: [
      'L’utilisateur peut régler son navigateur pour refuser tous les cookies ou pour être averti lorsqu’un cookie est envoyé. La désactivation des cookies techniques pourrait compromettre le fonctionnement du site.',
      'Instructions pour les principaux navigateurs :',
      {
        rows: [
          [
            'Google Chrome',
            'Menu > Paramètres > Confidentialité et sécurité > Cookies et autres données des sites ;',
          ],
          [
            'Mozilla Firefox',
            'Menu > Paramètres > Vie privée et sécurité > Cookies et données de sites ;',
          ],
          [
            'Safari',
            'Préférences > Confidentialité > Gérer les données de sites web ;',
          ],
          [
            'Microsoft Edge',
            'Menu > Paramètres > Cookies et autorisations de site.',
          ],
        ],
      },
    ],
  },
  retention: {
    title: 'Conservation des données',
    blocks: [
      'Les données recueillies par les cookies sont conservées pendant la durée strictement nécessaire aux finalités pour lesquelles elles ont été collectées, dans le respect des dispositions applicables. Les cookies techniques de session sont supprimés à la fermeture du navigateur ; les cookies persistants ont une durée variable, indiquée dans les informations du bandeau cookies.',
    ],
  },
  rights: {
    title: 'Droits de l’utilisateur',
    blocks: [
      'En ce qui concerne le traitement des données personnelles effectué au moyen des cookies, l’utilisateur a le droit de :',
      {
        list: [
          'Accéder à ses données personnelles (art. 15 du RGPD) ;',
          'Rectifier des données inexactes (art. 16 du RGPD) ;',
          'Obtenir l’effacement des données (art. 17 du RGPD) ;',
          'Limiter le traitement (art. 18 du RGPD) ;',
          'S’opposer au traitement (art. 21 du RGPD) ;',
          'Introduire une réclamation auprès de l’autorité italienne de protection des données personnelles (www.garanteprivacy.it).',
        ],
      },
      'Pour exercer ses droits, l’utilisateur peut contacter le responsable du traitement en écrivant à info@akwabafestival.it ou à l’adresse postale indiquée au début de ce document.',
    ],
  },
  updates: {
    title: 'Mises à jour',
    blocks: [
      'Le responsable du traitement se réserve le droit de modifier la présente politique relative aux cookies à tout moment, en l’annonçant de manière appropriée sur le site. La version à jour sera toujours disponible sur la page dédiée du site web.',
    ],
  },
}
