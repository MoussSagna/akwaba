# Animations

Pas de bibliothèque : tout est en CSS dans `app/animations.css`, avec trois petits composants dans `app/components/motion/`.

| Effet                                                  | Où                                                                  |
| ------------------------------------------------------ | ------------------------------------------------------------------- |
| Rideau d'ouverture avec le logo                        | `Intro`, une fois par visite, environ 2 secondes                    |
| Arrivée du titre, du texte, des boutons                | Classes `hero-line`, `hero-stroke` et `rise`                        |
| Apparition au défilement                               | Attribut `data-reveal`, piloté par `ScrollReveal`                   |
| Chiffres qui comptent                                  | `CountUp`                                                           |
| Bandeau de danses, zoom de la vidéo, photo, empreintes | Classes `marquee`, `hero-video`, `hero-content`, `parallax`, `turn` |
| Passage d'une page à l'autre                           | Propriété `viewTransition` sur les liens                            |
| Photo qui grandit de la carte à la fiche               | `TeacherGrid`, avec `withViewTransition` (`lib/view-transition.ts`) |

L'en-tête reste fixé en haut. Il se réduit et prend un fond crème après 40 px de défilement.

Dans le menu, un trait orange marque la page en cours. Pendant le défilement, il passe à Pass, Infos ou Programme quand la section est à l'écran (`use-active-section.ts`).

## Faire apparaître un élément

```tsx
<p data-reveal>Un bloc</p>
<ul data-reveal="list">Chaque enfant apparaît l'un après l'autre</ul>
```

Pour un élément visible dès l'arrivée sur la page, utiliser la classe `rise`, avec `style={{ '--step': 2 }}` pour le décaler. Ne pas mettre les deux sur le même élément.

## Règles

- Tout effet va dans le bloc `prefers-reduced-motion: no-preference`. Un visiteur qui a réduit les animations voit l'état final.
- Le contenu reste visible sans JavaScript : c'est `ScrollReveal` qui masque, jamais le CSS seul.
- Animer `opacity`, `translate`, `scale`, `rotate` ou `clip-path`, pas les dimensions. La seule exception est le logo de l'en-tête.
- Rien ne bouge en boucle en dehors de la vidéo, qui a son bouton pause. Le bandeau avance avec le défilement et s'arrête avec lui.
- Le rideau ne bloque pas les clics et ne dépasse pas 2,2 secondes.
- Les effets liés au défilement utilisent `animation-timeline`. Un navigateur qui ne le connaît pas les affiche fixes.
