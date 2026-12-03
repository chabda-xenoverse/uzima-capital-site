# Page Activities (Activités)

Correspond à la section "02 Activités" du site actuel : les 4 métiers du groupe.

## Contenu de référence (site actuel)

1. **Transaction Advisory** — M&A, levée de capitaux, due diligence
2. **Private Equity** — capital de croissance pour PME et futurs champions africains
3. **Commodities Trading** — flux commerciaux structurés, corridors d'approvisionnement
4. **Real Estate Advisory** — conseil en investissement immobilier, acquisitions, structuration de portefeuille

Chaque activité a un lien/flèche vers plus de détail sur le site actuel (à conserver ou transformer en vraies sous-pages si besoin plus tard).

## Notes de design

- Section sur fond sombre `--color-navy` sur le site actuel (texte blanc, accents `--color-yellow`). À garder pour contraster avec les autres pages plus claires.
- Liste actuelle = 4 lignes empilées avec numéro, titre, description. À moderniser (cartes, grille, hover plus marqué, etc.) en gardant la même info.

## À faire

- [x] Composant ActivityCard / ActivityRow (numéro, titre, description) — voir `ActivityGrid.jsx` (grille responsive de 4 cartes numérotées 01–04, hover state, fond `--color-navy` conservé)
- [x] Intro de section (`ActivitiesIntro.jsx`) avec eyebrow « Nos métiers » et titre fort
- [ ] Décider si chaque activité devient une sous-page dédiée plus tard — pour l'instant la flèche de chaque carte est purement décorative (pas de lien réel, aucune route `/activities/...` n'existe encore)
