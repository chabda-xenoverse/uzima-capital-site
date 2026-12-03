# components

Composants partagés entre plusieurs pages (header/nav, footer, boutons, cartes, etc.).

- `Header/` — en-tête + navigation principale, sticky. Intégré pour l'instant
  sur la page Home uniquement ; à reprendre sur les autres pages au fur et à
  mesure de leur développement.
- `Footer/` — pied de page (wordmark, tagline, nav repeat). Même statut : Home
  uniquement pour l'instant.

D'autres composants partagés (boutons, cartes, etc.) pourront être extraits ici
plus tard si plusieurs pages en ont besoin — pour l'instant les boutons de la
page Home vivent dans `src/pages/Home/Home.css` (`.btn`, `.btn--primary`,
`.btn--secondary`).
