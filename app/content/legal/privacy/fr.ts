import type { PrivacySections } from './sections'

/** Traduction du texte italien, à faire relire par le festival. */
export const privacyFr: PrivacySections = {
  controller: {
    title: 'Responsable du traitement',
    blocks: [
      'Le responsable du traitement des données personnelles est :',
      {
        rows: [
          ['Association', 'DESTINATION WEST AFRICA APS'],
          [
            'Adresse',
            'Viale Caduti Guerra di Liberazione n. 312 – 00128 Rome, Italie',
          ],
          ['Code fiscal', '97616810582'],
          ['Numéro de TVA', '14538581001'],
          ['Email', 'info@akwabafestival.it'],
          ['Site web', 'www.akwabafestival.it'],
        ],
      },
      'Le festival Akwaba est né à l’initiative de N’Guessan Ettien et Asukani Bondo Symphorien.',
    ],
  },
  data: {
    title: 'Données collectées et finalités',
    blocks: [
      { heading: '2.1 Données de navigation' },
      'Les systèmes informatiques et les logiciels qui font fonctionner le site web recueillent, au cours de leur fonctionnement normal, certaines données personnelles dont la transmission est inhérente aux protocoles de communication d’Internet (adresses IP, type de navigateur, système d’exploitation, etc.). Ces données sont traitées à des fins de statistiques anonymes et pour vérifier le bon fonctionnement du site.',
      {
        label: 'Base juridique :',
        text: 'intérêt légitime du responsable du traitement (art. 6, par. 1, point f, du RGPD).',
      },
      { heading: '2.2 Données fournies volontairement – Achat de billets' },
      'Pour l’achat des billets d’entrée à l’événement Akwaba Festival au moyen du système WooCommerce intégré au site, les données suivantes sont collectées :',
      {
        list: [
          'Nom et prénom ;',
          'Adresse email ;',
          'Données de facturation (adresse, ville, code postal, pays) ;',
          'Données de paiement (gérées directement par Stripe, conforme à la norme PCI-DSS).',
        ],
      },
      {
        label: 'Finalité :',
        text: 'gestion de la commande, émission du billet, communications relatives à l’achat effectué.',
      },
      {
        label: 'Base juridique :',
        text: 'exécution du contrat (art. 6, par. 1, point b, du RGPD).',
      },
      {
        heading: '2.3 Données fournies volontairement – Formulaires de contact',
      },
      'Par le formulaire de contact (Contact Form 7), nous recueillons le nom, l’adresse email et le contenu du message envoyé.',
      { label: 'Finalité :', text: 'réponse aux demandes des utilisateurs.' },
      {
        label: 'Base juridique :',
        text: 'consentement de la personne concernée (art. 6, par. 1, point a, du RGPD) et intérêt légitime.',
      },
      { heading: '2.4 Photos et vidéos pendant l’événement' },
      {
        notice: [
          {
            label: 'AVIS IMPORTANT :',
            text: 'Pendant l’événement Akwaba Festival, des photos et des vidéos pourront être prises par l’organisation ou par des opérateurs qu’elle a autorisés.',
          },
          'Toute personne qui achète un billet pour l’événement consent, au sens de l’art. 6, par. 1, point a, et de l’art. 9 du RGPD le cas échéant, à être filmée ou photographiée et à l’utilisation de son image à des fins promotionnelles et informatives. Les images et les vidéos pourront être publiées et diffusées par :',
          {
            list: [
              'Le site web www.akwabafestival.it ;',
              'Les réseaux sociaux officiels de l’association (Facebook, Instagram et autres) ;',
              'Les supports publicitaires imprimés et numériques relatifs à l’événement.',
            ],
          },
          'Le consentement est donné au moment de l’achat du billet. Toute personne qui ne souhaite pas être filmée ou photographiée devra le signaler aux organisateurs avant ou pendant l’événement. Elle pourra retirer son consentement à tout moment en contactant le responsable du traitement, sans que cela remette en cause la licéité du traitement effectué avant ce retrait.',
        ],
      },
    ],
  },
  processing: {
    title: 'Modalités de traitement',
    blocks: [
      'Les données personnelles sont traitées sur support électronique et/ou papier, selon une organisation et des logiques strictement liées aux finalités indiquées, et de manière à garantir leur sécurité et leur confidentialité, dans le respect des art. 25 et 32 du RGPD.',
      'Le traitement est effectué par des personnes spécialement désignées par le responsable du traitement et par d’éventuels sous-traitants nommés au sens de l’art. 28 du RGPD.',
    ],
  },
  recipients: {
    title: 'Sous-traitants et destinataires',
    blocks: [
      'Les données pourront être communiquées aux tiers suivants, qui agissent en qualité de sous-traitants au sens de l’art. 28 du RGPD :',
      {
        rows: [
          [
            'Stripe Payments Europe, Ltd.',
            'gestion des paiements en ligne par une passerelle sécurisée conforme à la norme PCI-DSS ;',
          ],
          ['Hébergeur (Aruba S.p.A.)', 'services d’hébergement du site web ;'],
          [
            'Google LLC (via Site Kit)',
            'services d’analyse statistique des visites ;',
          ],
          [
            'WP Mail SMTP / fournisseur email',
            'gestion des communications transactionnelles.',
          ],
        ],
      },
      'Les données ne feront l’objet d’aucune diffusion non autorisée et ne seront pas cédées à des tiers à des fins commerciales sans le consentement de la personne concernée.',
    ],
  },
  transfers: {
    title: 'Transfert des données vers des pays tiers',
    blocks: [
      'Certains des fournisseurs indiqués ci-dessus (par ex. Google LLC, Stripe) ont leur siège aux États-Unis d’Amérique ou dans d’autres pays hors de l’UE. Le transfert des données a lieu dans le respect des garanties prévues aux art. 45 et suivants du RGPD (décisions d’adéquation, clauses contractuelles types). Pour plus d’informations, il est possible de contacter le responsable du traitement.',
    ],
  },
  retention: {
    title: 'Conservation des données',
    blocks: [
      'Les données personnelles seront conservées pendant la durée strictement nécessaire aux finalités pour lesquelles elles ont été collectées :',
      {
        rows: [
          [
            'Données relatives aux achats',
            '10 ans à des fins fiscales et comptables, conformément à la loi ;',
          ],
          [
            'Données des formulaires de contact',
            'jusqu’au traitement complet de la demande et pendant 24 mois au maximum ;',
          ],
          [
            'Données de navigation',
            'session en cours ou 12 mois au maximum sous forme anonyme ;',
          ],
          [
            'Photos et vidéos',
            'conservées pendant toute la durée des activités promotionnelles de l’association, sauf retrait du consentement.',
          ],
        ],
      },
    ],
  },
  rights: {
    title: 'Droits des personnes concernées',
    blocks: [
      'Les personnes concernées peuvent exercer, au sens des art. 15 à 22 du RGPD, les droits suivants :',
      {
        list: [
          'Droit d’accès à leurs données personnelles (art. 15) ;',
          'Droit de rectification des données inexactes (art. 16) ;',
          'Droit à l’effacement (« droit à l’oubli ») (art. 17) ;',
          'Droit à la limitation du traitement (art. 18) ;',
          'Droit à la portabilité des données (art. 20) ;',
          'Droit d’opposition au traitement (art. 21) ;',
          'Droit de retirer leur consentement à tout moment, sans remettre en cause la licéité du traitement fondé sur le consentement donné avant ce retrait (art. 7, par. 3).',
        ],
      },
      'Pour exercer ces droits ou pour toute information relative au traitement des données personnelles, la personne concernée peut contacter le responsable du traitement par email à info@akwabafestival.it ou à l’adresse postale indiquée.',
      'La personne concernée a également le droit d’introduire une réclamation auprès de l’autorité italienne de protection des données personnelles (Garante Privacy), dont le siège est Piazza Venezia n. 11 – 00187 Rome, site web : www.garanteprivacy.it.',
    ],
  },
  security: {
    title: 'Sécurité des données',
    blocks: [
      'Le responsable du traitement adopte des mesures techniques et organisationnelles propres à garantir un niveau de sécurité adapté au risque, au sens de l’art. 32 du RGPD. Le site utilise le plugin Really Simple Security pour la protection de l’infrastructure WordPress et le protocole HTTPS pour le chiffrement des communications.',
    ],
  },
  updates: {
    title: 'Mises à jour',
    blocks: [
      'La présente politique de confidentialité peut être mise à jour à tout moment. La version à jour sera publiée sur le site avec sa date de révision. Nous vous invitons à consulter cette page régulièrement.',
    ],
  },
}
