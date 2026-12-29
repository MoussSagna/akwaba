# Akwaba Festival

Site du festival de danses et cultures afro Akwaba, en italien, français et anglais.

## Démarrer

Node 22.22 ou plus récent.

```bash
npm install
npm run dev
```

| Commande             | Effet                                               |
| -------------------- | --------------------------------------------------- |
| `npm run dev`        | Lance le site en local                              |
| `npm run build`      | Génère le site statique dans `build/client`         |
| `npm run preview`    | Sert le site généré sur http://localhost:4173       |
| `npm run test`       | Lance les tests Vitest                              |
| `npm run test:watch` | Relance les tests à chaque changement               |
| `npm run lint`       | Lance ESLint                                        |
| `npm run typecheck`  | Vérifie les types                                   |
| `npm run format`     | Met le code en forme avec Prettier                  |
| `npm run check`      | Mise en forme, lint, types et tests, dans cet ordre |

## Documentation

Tout est dans le dossier [`agent/`](agent/README.md) : architecture, design, langues, contenus et conventions.
