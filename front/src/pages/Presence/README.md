# Page Presence (Présence)

Correspond à la section "04 Présence" du site actuel.

## Contenu de référence (site actuel)

3 cartes de localisation :

1. **Siège du groupe** — Abidjan, Côte d'Ivoire (en cours d'installation) — carte mise en avant (fond `--color-paper`, filet supérieur `--color-yellow`)
2. **Afrique** — 54 économies, déploiement progressif
3. **International** — marchés mondiaux majeurs, réseau d'investisseurs et partenaires

## Notes de design

- Grille de 3 cartes avec séparateurs `--color-line`.
- Pourrait évoluer vers une carte (map) interactive de l'Afrique pour un rendu plus "moderne" — à discuter plus tard, pas bloquant pour cette préparation de repo.

## À faire

- [x] Composant LocationCard (intégré dans `LocationGrid.jsx`, carte "Siège du groupe" mise en avant avec fond `--color-paper` + filet supérieur `--color-yellow`)
- [x] Section d'intro (`PresenceIntro.jsx`) avec kicker "Présence" + titre + chapeau
- [x] Page assemblée (`Presence.jsx`) avec `Header` / `Footer` partagés + CSS dédiée (`Presence.css`)
- [ ] Étudier une carte interactive (optionnel, V2) — mentionné en note sous la grille, non bloquant
