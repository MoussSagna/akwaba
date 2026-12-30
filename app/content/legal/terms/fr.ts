import type { TermsSections } from './sections'

/** Traduction du texte italien, à faire relire par le festival. */
export const termsFr: TermsSections = {
  seller: {
    title: 'Identité du vendeur',
    blocks: [
      'Le présent document régit les conditions de vente des billets du festival Akwaba. Cette vente est gérée par :',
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
      'Le festival Akwaba est un événement culturel consacré à la danse africaine (coupé-décalé, ndombolo, azonto, amapiano, kuduro, afro mbokalisation), organisé par l’association DESTINATION WEST AFRICA APS, née à l’initiative de N’Guessan Ettien et Asukani Bondo Symphorien.',
    ],
  },
  scope: {
    title: 'Champ d’application',
    blocks: [
      'Les présentes conditions générales de vente s’appliquent à tous les achats effectués sur le site web www.akwabafestival.it, et en particulier à l’achat de billets pour participer à l’événement Akwaba Festival.',
      'À l’heure actuelle, le site permet uniquement l’achat de billets pour l’événement. Une boutique de produits officiels pourra être ouverte à l’avenir ; elle sera régie par des conditions spécifiques.',
      'L’accès au site et la passation d’une commande impliquent l’acceptation pleine et entière des présentes conditions générales de vente, de la politique de confidentialité et de la politique relative aux cookies du site.',
    ],
  },
  purchase: {
    title: 'Déroulement de l’achat',
    blocks: [
      'Les achats sur le site www.akwabafestival.it sont gérés par la plateforme de commerce en ligne WooCommerce. Pour effectuer un achat, l’utilisateur devra :',
      {
        list: [
          'Sélectionner le billet souhaité et la quantité ;',
          'Passer au panier puis au paiement ;',
          'Saisir ses données de facturation et/ou de contact ;',
          'Choisir le mode de paiement disponible ;',
          'Confirmer la commande.',
        ],
      },
      'La commande est réputée conclue et ferme au moment où le système confirme le paiement. L’utilisateur recevra un email de confirmation de commande contenant le récapitulatif de l’achat et les billets achetés.',
    ],
  },
  payment: {
    title: 'Prix et paiement',
    blocks: [
      'Les prix des billets sont indiqués sur le site en euros (EUR) et comprennent la TVA lorsqu’elle s’applique. Le vendeur se réserve le droit de modifier les prix à tout moment ; ces modifications seront sans effet sur les commandes déjà confirmées.',
      { heading: '4.1 Modes de paiement' },
      'Tous les paiements sont traités de manière sécurisée par la passerelle de paiement Stripe, service certifié PCI-DSS, qui garantit la sécurité des transactions. Les modes de paiement acceptés sont :',
      {
        list: [
          'Carte de crédit ou de débit (Visa, Mastercard, American Express) ;',
          'Cartes prépayées compatibles avec les réseaux indiqués ci-dessus ;',
          'Autres modes éventuellement activés dans Stripe (par ex. PayPal, s’il est activé).',
        ],
      },
      'Les données de la carte ne sont jamais transmises aux serveurs du vendeur : elles sont gérées directement par Stripe, conformément aux normes de sécurité internationales.',
    ],
  },
  delivery: {
    title: 'Remise des billets',
    blocks: [
      'Les billets achetés sont envoyés au format numérique (électronique) à l’adresse email fournie lors de l’achat. Le billet contient un code d’accès unique, qui sera vérifié à l’entrée de l’événement.',
      'Le vendeur n’est pas responsable de la non-réception de l’email de confirmation due à une erreur dans l’adresse email saisie par l’utilisateur, à un filtre antispam ou à un problème technique imputable au fournisseur de messagerie de l’utilisateur.',
      'Si le billet n’est pas reçu dans les 24 heures suivant l’achat, l’utilisateur est invité à contacter l’organisation à l’adresse info@akwabafestival.it.',
    ],
  },
  refunds: {
    title: 'Politique de remboursement',
    blocks: [
      {
        notice: [
          {
            label: 'IMPORTANT – BILLETS NON REMBOURSABLES :',
            text: 'Les billets achetés pour l’événement Akwaba Festival ne sont pas remboursables. En effectuant l’achat, l’utilisateur accepte expressément et sans réserve la présente politique de non-remboursement.',
          },
        ],
      },
      'Les billets sont nominatifs et ne peuvent pas être cédés à des tiers, sauf indication contraire de l’organisation.',
      'En cas d’annulation ou de report de l’événement par l’organisation, le vendeur se réserve la faculté d’évaluer, à sa discrétion, d’éventuels remboursements partiels ou totaux ou la validité du billet pour la nouvelle date, et en informera les acheteurs par email.',
      'Les utilisateurs sont informés que, conformément à l’art. 59, alinéa 1, lettre n) du décret législatif italien 206/2005 (code de la consommation), le droit de rétractation ne s’applique pas aux contrats portant sur la fourniture de services liés aux activités de loisirs si le contrat prévoit une date ou une période d’exécution spécifique (événements, spectacles, manifestations sportives et similaires). L’achat de billets pour l’événement Akwaba Festival relève de cette exception.',
    ],
  },
  filming: {
    title: 'Photos et vidéos pendant l’événement',
    blocks: [
      'Pendant l’événement Akwaba Festival, des photos et des vidéos pourront être réalisées par l’organisation ou par des personnes qu’elle a autorisées.',
      'En achetant le billet, l’utilisateur accepte d’être filmé ou photographié pendant l’événement et y consent. Les images et les vidéos pourront être utilisées par l’association DESTINATION WEST AFRICA APS à des fins de promotion, d’information et de communication, et pourront être publiées sur :',
      {
        list: [
          'Le site web officiel www.akwabafestival.it ;',
          'Les réseaux sociaux officiels de l’association ;',
          'Les supports promotionnels imprimés et numériques.',
        ],
      },
      'Tout participant qui ne souhaite pas être filmé ou photographié devra le signaler aux organisateurs avant le début de l’événement. Pour demander le retrait d’images déjà publiées, il est possible de contacter le vendeur à l’adresse info@akwabafestival.it.',
    ],
  },
  medical: {
    title: 'Déclarations de l’acheteur – Certificat médical',
    blocks: [
      'Le festival Akwaba prévoit une participation active à des activités physiques, sportives et artistiques. En achetant le billet, l’utilisateur déclare expressément :',
      {
        list: [
          'être en possession d’un certificat médical valide, pour la pratique sportive hors compétition ou en compétition, adapté à la participation à des activités physiques, sportives ou artistiques ;',
          'dégager l’organisation du festival Akwaba, prévu à Reggio Emilia les 24 et 25 octobre 2026, de toute responsabilité relative à d’éventuels accidents résultant de l’absence de ce certificat médical ;',
          'savoir que la participation à l’événement requiert au minimum le certificat médical pour la pratique sportive hors compétition ;',
          'dégager en outre l’organisation du festival Akwaba de toute responsabilité pour d’éventuels accidents ou dommages survenus pendant les activités, même sans lien avec la possession ou l’absence du certificat médical.',
        ],
      },
      'L’organisation se réserve le droit de refuser l’accès aux activités à toute personne qui n’est pas en mesure de présenter un certificat médical valide. Dans ce cas, le billet ne donne droit à aucun remboursement.',
    ],
  },
  liability: {
    title: 'Responsabilité',
    blocks: [
      'Le vendeur n’est pas responsable :',
      {
        list: [
          'Des dommages aux personnes ou aux biens survenus pendant l’événement, sauf dol ou faute grave de l’organisation ;',
          'De l’impossibilité d’accéder à l’événement due à un comportement de l’utilisateur contraire au règlement de l’événement ;',
          'De la perte ou du vol du billet électronique de l’acheteur.',
        ],
      },
      'L’organisation se réserve le droit de refuser l’accès à l’événement ou d’en exclure les participants dont le comportement est contraire à la loi, à l’ordre public ou au règlement intérieur de l’événement, sans droit à aucun remboursement.',
    ],
  },
  entry: {
    title: 'Sécurité et contrôles à l’entrée',
    blocks: [
      'L’organisation se réserve le droit d’effectuer des contrôles à l’entrée de l’événement, dans le respect des règles de sécurité applicables. Les participants sont tenus de présenter leur billet numérique (sur smartphone ou imprimé) à l’entrée. En cas de billet dupliqué ou contrefait, l’accès pourra être refusé.',
    ],
  },
  law: {
    title: 'Loi applicable et tribunal compétent',
    blocks: [
      'Les présentes conditions générales de vente sont régies par la loi italienne. Tout litige relatif à l’interprétation, à l’exécution ou à la validité du présent contrat relève du tribunal de Rome, sauf disposition légale impérative contraire applicable aux consommateurs résidant dans l’Union européenne.',
      'En cas de litige, l’utilisateur pourra aussi recourir à la procédure de règlement extrajudiciaire des litiges (ODR – Online Dispute Resolution) sur la plateforme européenne accessible à l’adresse : https://ec.europa.eu/consumers/odr.',
    ],
  },
  changes: {
    title: 'Modification des conditions',
    blocks: [
      'Le vendeur se réserve le droit de modifier les présentes conditions générales de vente à tout moment. Les modifications prendront effet à la date de leur publication sur le site. Les commandes déjà confirmées restent soumises aux conditions en vigueur au moment de l’achat.',
    ],
  },
  help: {
    title: 'Contacts',
    blocks: [
      'Pour toute information, précision ou réclamation, l’utilisateur peut contacter l’organisation :',
      {
        rows: [
          ['Email', 'info@akwabafestival.it'],
          [
            'Courrier',
            'DESTINATION WEST AFRICA APS, Viale Caduti Guerra di Liberazione n. 312 – 00128 Rome, Italie',
          ],
        ],
      },
    ],
  },
}
