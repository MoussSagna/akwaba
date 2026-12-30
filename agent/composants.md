# Composants

## shadcn/ui

Configuration dans `components.json`. Pour ajouter un composant :

```bash
npx shadcn@latest add dialog
```

Les composants arrivent dans `app/components/ui/` et nous appartiennent : on les adapte à la charte. Ne pas y mettre de contenu ni de texte. Un texte lu par les lecteurs d'écran passe en propriété, comme `closeLabel` dans `sheet.tsx`.

Déjà présents : `button` (variantes `default`, `secondary`, `outline`, `ghost`), `sheet` (menu du téléphone), `dropdown-menu` (choix de la langue), `input` (champs de formulaire) et `dialog` (fiche d'un enseignant).

Un lien qui ressemble à un bouton : `<Button asChild><Link … /></Button>`.

## Composants du site

- Un composant par fichier, nom en `kebab-case.tsx`, export nommé. Seules les pages de `routes/` ont un export par défaut.
- Une section de page est une `<section>` avec `aria-labelledby` relié à son `SectionTitle`.
- Les données viennent de `content/`, les textes de `useI18n()`. Rien en dur dans le JSX, sauf Learn, Move, Connect.
- Classes conditionnelles avec `cn()`.

`PageHeader` ouvre toutes les pages sauf l'accueil : titre `h1` et phrase d'introduction.

`SocialIcon` affiche les logos des réseaux, absents de lucide. Pour en ajouter un, copier son tracé depuis [Simple Icons](https://simpleicons.org).

## Calendrier

`ProgrammeCalendar` lit `content/programme.ts`. Les heures affichées, la hauteur et les colonnes se calculent seules : `placeSlots()` met côte à côte les cours qui se chevauchent.

## Accessibilité

- Tout s'utilise au clavier, avec un focus visible.
- Zones cliquables d'au moins 44 px.
- `alt=""` pour une image décorative ou déjà décrite par le texte voisin, sinon une vraie description.
- Une couleur ne porte jamais seule une information.
