# Page Vision

Correspond à la section "01 Vision" du site actuel.

## Contenu de référence (site actuel)

- Kicker : "Vision" / "Notre conviction"
- Titre : conviction que le prochain siècle économique de l'Afrique se construira avec du capital stratégique
- 3 valeurs : **Excellence**, **Innovation**, **Impact**

## Notes de design

- Fond blanc/clair (`--color-paper` possible), kicker en `--color-green`, titre en `--color-navy`.
- Bloc des 3 valeurs : labels en `--color-red`, titres de valeur en `--color-green` (comme sur le site actuel) — à revisiter pour un rendu plus visuel (icônes, cartes, etc.) plutôt qu'une simple liste.

## À faire

- [x] Composant "Conviction" (texte + mise en page éditoriale) — `Conviction.jsx`, grille asymétrique titre/texte, kicker vert, titre navy, label rouge "Notre conviction".
- [x] Composant ValuesGrid (Excellence / Innovation / Impact) — `ValuesGrid.jsx`, cartes numérotées (01/02/03) avec séparateurs verticaux, titres en vert, numéros en jaune.
- [ ] Relecture visuelle dans un navigateur une fois le build Node disponible (non testable dans cet environnement).
- [ ] Revoir le texte éditorial de la conviction si le client souhaite des formulations différentes.
