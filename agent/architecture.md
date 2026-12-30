# Architecture

## Outils

| Rôle      | Choix                                              |
| --------- | -------------------------------------------------- |
| Interface | React 19, TypeScript 6                             |
| Pages     | React Router 8, en génération statique             |
| Build     | Vite 8                                             |
| Styles    | Tailwind CSS 4, composants shadcn/ui               |
| Tests     | Vitest, Testing Library, jsdom                     |
| Qualité   | ESLint 9 (accessibilité et hooks inclus), Prettier |

Le site n'a pas de serveur. `npm run build` écrit un fichier HTML par page et par langue. Les moteurs de recherche lisent donc le contenu sans exécuter de JavaScript, et n'importe quel hébergeur statique convient.

TypeScript reste en 6.0 et ESLint en 9 : `typescript-eslint` et `eslint-plugin-jsx-a11y` n'acceptent pas encore les versions suivantes.

## Dossiers

```
app/
  root.tsx            Document HTML, langue de la page
  routes.ts           Liste des adresses, générée depuis i18n/paths.ts
  app.css             Couleurs, typos, utilitaires de titre
  routes/             Une page par fichier, et site-layout.tsx (en-tête, pied de page)
  components/
    ui/               Composants shadcn
    layout/           En-tête, pied de page, choix de langue
    home/             Sections de l'accueil
    form/             Champs et formulaires envoyés par email
    legal/            Mise en forme des textes juridiques
    motion/           Ouverture, apparition au défilement, chiffres
    programme/        Calendrier du week-end
  content/            Données du festival : enseignants, programme, tarifs, liens
  i18n/               Langues, adresses, textes de l'interface
  lib/                Fonctions sans React : calendrier, formats, cn()
public/               Images et vidéos, servies telles quelles
agent/                Cette documentation
```

L'alias `~/` pointe vers `app/`.

## Sens des dépendances

`routes` utilise `components`, qui utilise `content`, `i18n` et `lib`. Jamais dans l'autre sens. `lib` ne connaît pas React.

## Ajouter une page

1. Ajouter la page dans `pages` et ses adresses dans `slugs`, dans `app/i18n/paths.ts`.
2. Créer le fichier dans `app/routes/` et l'indiquer dans `files`, dans `app/routes.ts`.
3. Ajouter son titre et sa description dans `meta`, dans les trois fichiers de `app/i18n/messages/`.
4. Ajouter le lien dans `site-header.tsx` si la page va dans le menu, ou dans `morePages` (`paths.ts`) si elle va dans le pied de page et le menu du téléphone.

La page est alors générée dans les trois langues.

## Hébergement

Publier `build/client`. L'hébergeur doit servir `fr/index.html` pour `/fr`, et `__spa-fallback.html` pour les adresses inconnues, de préférence avec le code 404. `npm run preview` reproduit ce comportement, sauf le code 404.

## Pas encore fait

- Balises `hreflang`, plan du site et image de partage : elles demandent l'adresse définitive du site.
- Achat de pass, inscription à une newsletter.
- Hébergement et nom de domaine.
