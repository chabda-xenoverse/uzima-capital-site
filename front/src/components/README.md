# components

Composants partagés entre plusieurs pages (header/nav, footer, boutons, cartes, etc.).

- `Header/` — en-tête + navigation principale, sticky. Intégré sur les 7 pages
  (Home, Vision, Activities, Deployment, Presence, Investors, Contact).
- `Footer/` — pied de page (wordmark, tagline, nav repeat). Même statut :
  intégré partout.

Les boutons (`.btn`, `.btn--primary`, `.btn--secondary`, ...) ne sont **pas**
encore extraits ici : chaque page qui en a besoin les redéfinit localement
dans son propre fichier CSS (petite duplication volontaire pour l'instant,
le temps que le besoin de variantes se stabilise). Si ça devient répétitif,
extraire un `components/Button/` partagé sera le prochain refactor naturel.
