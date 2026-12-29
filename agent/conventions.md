# Conventions

## Avant d'envoyer

```bash
npm run check
npm run build
```

Les deux doivent passer.

## Code

- TypeScript strict. Pas de `any`, pas de `@ts-ignore`.
- Noms de code en anglais, commentaires en français. Un commentaire explique pourquoi, pas quoi.
- Prettier décide de la mise en forme : pas de point-virgule, guillemets simples.
- Ne pas désactiver une règle ESLint sans expliquer la raison sur la ligne.
- Vérifier qu'un outil existant ne suffit pas avant d'ajouter une dépendance.

## Tests

- Vitest, dans un fichier `.test.ts` ou `.test.tsx` à côté du code testé.
- Tester ce que voit le visiteur : chercher par rôle et par nom (`getByRole`), pas par classe CSS.
- À tester : calculs, adresses et langues, interactions. Inutile de tester une section qui n'affiche que du texte.
- Un bug corrigé vient avec un test qui échouait avant.
- jsdom ne calcule pas la mise en page : vérifier aussi dans un navigateur à 390 et 1440 px, dans les trois langues.

## Git

- `dev` : la version en cours. Chaque sujet part de `dev` sur sa propre branche.
- Nom de branche : `type/sujet-court`, en minuscules et avec des tirets.
  - `feat/` : nouveauté, par exemple `feat/formulaire-newsletter`
  - `fix/` : correction, par exemple `fix/menu-telephone`
  - `docs/` : documentation
  - `refactor/` : code réorganisé, sans effet visible
  - `test/` : tests seulement
  - `chore/` : outils, dépendances, réglages
- `prod` : la version en ligne. Elle ne reçoit que `dev`, une fois vérifiée.
- Toute fusion passe par une pull request, vers `dev` comme vers `prod`. Jamais de commit ni de fusion directe sur ces deux branches.
- Des commits courts qui disent ce qui change.
- Ne jamais envoyer de clé ni de mot de passe : le dépôt est public.
