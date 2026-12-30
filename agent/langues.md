# Langues

Italien, français, anglais. L'italien est la langue par défaut.

| Page            | Italien                 | Français              | Anglais                    |
| --------------- | ----------------------- | --------------------- | -------------------------- |
| Accueil         | `/`                     | `/fr`                 | `/en`                      |
| Identité        | `/identita`             | `/fr/identite`        | `/en/identity`             |
| Line-up         | `/line-up`              | `/fr/line-up`         | `/en/line-up`              |
| Éditions        | `/edizioni`             | `/fr/editions`        | `/en/editions`             |
| Contact         | `/contatti`             | `/fr/contact`         | `/en/contact`              |
| Partenaires     | `/partner`              | `/fr/partenaires`     | `/en/partners`             |
| Revue de presse | `/rassegna-stampa`      | `/fr/revue-de-presse` | `/en/press`                |
| Avis            | `/feedback`             | `/fr/avis`            | `/en/feedback`             |
| Confidentialité | `/privacy-policy`       | `/fr/confidentialite` | `/en/privacy-policy`       |
| Cookies         | `/cookie-policy`        | `/fr/cookies`         | `/en/cookie-policy`        |
| Conditions      | `/termini-e-condizioni` | `/fr/conditions`      | `/en/terms-and-conditions` |

La langue vient toujours de l'adresse. Il n'y a ni cookie ni redirection automatique. Changer de langue garde la page. Le choix se fait avec l'icône globe de l'en-tête, sur ordinateur comme sur téléphone.

## Où écrire un texte

- Texte d'interface (menu, titre, bouton) : `app/i18n/messages/it.ts`, `fr.ts`, `en.ts`.
- Texte lié à une donnée (nom d'un cours, d'un pass) : à côté de la donnée, dans `app/content/`, avec le type `Localized`.

`it.ts` sert de modèle. S'il manque une clé ou une langue, `npm run typecheck` échoue.

```tsx
const { locale, t, to } = useI18n()

t.passes.title // texte d'interface
pass.name[locale] // texte de contenu
to('lineUp') // adresse de la page dans la langue courante
```

Dates, prix et listes de noms : utiliser `app/lib/format.ts`, ne pas les écrire à la main.

## Style

- Learn, Move, Connect et Perform ne se traduisent pas.
- Le français et l'anglais ont été traduits depuis le site d'origine en italien, dont certaines phrases ont aussi été réécrites. À faire relire par le festival avant la mise en ligne.
