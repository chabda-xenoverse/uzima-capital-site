# Reveal

Composant partagé pour animer l'apparition/disparition d'un élément au scroll,
**dans les deux sens** : l'élément s'anime à l'entrée dans le viewport, et
repart à son état initial quand il en sort (pas d'animation "une seule fois").
C'est ce qui donne l'effet "vivant" en scrollant vers le haut comme vers le bas.

## Usage

```jsx
import Reveal from "../../components/Reveal/Reveal.jsx";

<Reveal variant="up">
  <h1>Mon titre</h1>
</Reveal>

<Reveal variant="scale" delay={120}>
  <div className="card">...</div>
</Reveal>
```

## Props

- `as` (string, défaut `"div"`) — balise HTML à rendre (`"li"`, `"section"`, etc.)
- `variant` (`"up" | "down" | "left" | "right" | "scale" | "fade"`, défaut `"up"`) — direction/type de l'animation
- `delay` (number, ms, défaut `0`) — délai avant le déclenchement, utile pour des effets de cascade (`delay={index * 80}` dans une liste)
- `className` — classes additionnelles, fusionnées avec les classes internes

## Accessibilité

Respecte `prefers-reduced-motion: reduce` : l'animation est désactivée
(l'élément reste directement visible, sans transition) pour les utilisateurs
qui l'ont demandé au niveau système.

## Convention d'usage sur ce site

- Titres/paragraphes de section : `variant="up"`
- Grilles de cartes (métiers, valeurs, localisations) : `variant="up"` avec un
  `delay` croissant par carte (cascade)
- Éléments latéraux/asymétriques : `variant="left"` / `variant="right"`
