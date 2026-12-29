# Design

Maquette d'origine : fond crème, prune profond, orange brûlé, titres très gras en capitales, photos de danse en grand.

## Couleurs

Définies dans `app/app.css`. Utiliser les classes Tailwind, jamais un code hexadécimal dans un composant.

| Classe         | Valeur    | Usage                                       |
| -------------- | --------- | ------------------------------------------- |
| `cream`        | `#f9f1e7` | Fond de page, texte sur prune               |
| `sand`         | `#f4e5d5` | Fond de section alternatif                  |
| `mist`         | `#e9e0e2` | Fin du dégradé derrière la photo du line-up |
| `plum`         | `#38132c` | Texte, sections sombres                     |
| `plum-line`    | `#6a4159` | Filets sur fond prune                       |
| `night`        | `#1f0a19` | Voile sur la vidéo                          |
| `flame`        | `#cc4310` | Boutons, accents sur fond clair             |
| `flame-bright` | `#f26a34` | Accents sur fond prune                      |
| `peach`        | `#ffb089` | Dates et cours débutants, sur fond prune    |

Les noms attendus par shadcn (`primary`, `background`, `border`…) sont reliés à cette palette dans le même fichier.

Contraste : au moins 4,5:1 pour le texte courant. `flame` ne se lit pas bien sur prune, y mettre `flame-bright` ou `peach`. Il n'y a pas de thème sombre.

## Typographies

Installées par npm (Fontsource) et servies par le site, sans appel à Google Fonts.

| Classe           | Police                | Usage                                                  |
| ---------------- | --------------------- | ------------------------------------------------------ |
| `font-sans`      | Figtree               | Texte courant (400, 700) et grands titres (900)        |
| `font-condensed` | Barlow Semi Condensed | Menus, boutons, noms, sous-titres, chiffres (600, 700) |

| Utilitaire      | Usage                                  | Taille     |
| --------------- | -------------------------------------- | ---------- |
| `title-display` | Titre de page, un seul par page (`h1`) | 46 à 92 px |
| `title-section` | Titre de section, via `SectionTitle`   | 34 à 52 px |

Texte courant : 17 px. Pas de texte sous 14 px. Les capitales viennent de `uppercase`, pas du texte lui-même.

## Mise en page

- `gutter` donne la marge latérale de toutes les sections.
- Les sections se touchent et alternent crème, prune et sable. Espacement vertical : `py-12`.
- Arrondis : `rounded-lg` pour photos et cartes, `rounded-md` pour les cours du calendrier, `rounded-full` pour les boutons.
- Pas d'ombres.
- Écrire d'abord pour le téléphone (390 px), puis `sm`, `md`, `lg`. Le menu complet apparaît à `lg`.

## Vidéo d'ouverture

- Elle remplit l'écran, sans le son, en boucle. Deux fichiers : `hero-portrait.mp4` sous 700 px, `hero-landscape.mp4` au-delà.
- Le bouton pause est obligatoire. La vidéo ne démarre pas si le visiteur a réduit les animations ; l'affiche reste alors visible.
- Garder chaque fichier sous 6 Mo et refaire `hero-poster.jpg` si la vidéo change.
