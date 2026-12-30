# Contenus

Tout est dans `app/content/`. Il n'y a pas d'outil d'administration pour l'instant.

| Fichier           | Contenu                                                       |
| ----------------- | ------------------------------------------------------------- |
| `teachers.ts`     | Enseignants, style de danse, photo                            |
| `teacher-bios.ts` | Biographies des enseignants                                   |
| `programme.ts`    | Jours et cours du week-end                                    |
| `passes.ts`       | Pass et tarifs à l'unité, en euros                            |
| `identity.ts`     | Valeurs, fondateurs                                           |
| `partners.ts`     | Partenaires : logo, présentation, photos                      |
| `press.ts`        | Articles de la revue de presse, en entier                     |
| `faq.ts`          | Questions fréquentes de la page Contact                       |
| `feedback.ts`     | Réponses proposées dans la page Avis                          |
| `editions.ts`     | 3ᵉ édition : chiffres, photos, invités                        |
| `legal/`          | Confidentialité, cookies et conditions, un fichier par langue |
| `site.ts`         | Email, lieu, réseaux sociaux                                  |

Les données actuelles sont celles de la 4ᵉ édition (24 et 25 octobre 2026), reprises du site https://www.akwabafestival.it/. Les chiffres +120 et +400 de l'accueil concernent la 3ᵉ édition.

## Ajouter un cours

```ts
{
  id: 'kuduro',
  day: 'sunday',
  start: '10:30',
  end: '12:00',
  kind: 'class', // ou 'beginners', 'party'
  title: styles.kuduro,
  teachers: ['miguel'],
}
```

Le calendrier place le cours tout seul. Un identifiant d'enseignant inconnu est refusé par `npm run typecheck`.

## Ajouter un enseignant

Photo dans `public/images/teachers/`, au format 4:5, moins de 150 Ko, puis une ligne dans `teachers.ts` et sa biographie en trois langues dans `teacher-bios.ts`. `instagram` est facultatif : ne mettre qu'un compte confirmé par le festival ou l'enseignant.

## Ajouter une photo

Fichier WebP de 1000 px au plus dans `public/images/festival/`, puis une ligne dans `photos.ts` avec sa description en trois langues. L'utiliser ensuite dans une page, dans `PhotoGrid` (mur de photos) ou dans `PhotoBand` (bande qui avance avec le défilement). La galerie de la 3ᵉ édition ne contient que des photos publiées sous cette édition.

## Formulaires

Les pages Contact et Avis n'ont pas de serveur. `MailForm` prépare un email à l'adresse de `site.ts`, que le visiteur envoie depuis sa messagerie. Pour recevoir les réponses sans passer par sa messagerie, il faudra un service d'envoi : remplacer alors `submit` dans `mail-form.tsx` et ajouter le consentement à la politique de confidentialité.

## Passer à la 5ᵉ édition

Mettre à jour `programme.ts`, `teachers.ts`, `passes.ts`, `partners.ts` et `faq.ts`, puis chercher « 2026 », « 4ª » et « 5ª » dans `app/i18n/messages/`.

## Textes juridiques

Dans `legal/privacy/`, `legal/cookies/` et `legal/terms/`, `it.ts` est le texte du festival, repris mot pour mot. Ne pas le réécrire sans son accord. `fr.ts` et `en.ts` en sont la traduction : changer les trois ensemble, et la date dans `index.ts`.

Ces textes décrivent encore les outils de l'ancien site WordPress (WooCommerce, Contact Form 7, Aruba, Site Kit, Complianz…) et un bandeau cookies que ce site n'a pas. Le festival doit les mettre à jour avant que ce site remplace l'ancien.

## Droits

Photos, vidéo et logo viennent du site actuel du festival. L'accord du festival et des photographes est à confirmer avant la mise en ligne. Ne pas inventer de date, de tarif ou de chiffre : laisser le texte « à venir ».
