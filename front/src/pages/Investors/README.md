# Page Investors (Investisseurs)

Correspond à la section "Investisseurs & partenaires" du site actuel. Aussi accessible via le lien d'en-tête "Relations investisseurs".

## Contenu de référence (site actuel)

- Appel à construire des relations de long terme avec investisseurs institutionnels, family offices, fonds et partenaires stratégiques
- Mention que les coordonnées et documents investisseurs seront ajoutés au lancement officiel
- Bouton CTA (`--color-yellow` sur fond vert sur le site actuel)

## Notes de design

- Fond `--color-green`, texte blanc, CTA en `--color-yellow` (bouton "button-yellow" sur le site actuel) — cohérent avec le reste du site, à garder.
- Prévoir un emplacement pour un futur formulaire de contact investisseurs ou lien mailto, une fois les informations officielles disponibles.

## À faire

- [x] Composant InvestorPitch (texte + CTA) — `InvestorPitch.jsx`, rendu via `Investors.jsx`
- [x] CTA honnête pour la phase pré-lancement : bouton "Contacter l'équipe" vers `/contact` + note explicite que les coordonnées et documents dédiés arrivent au lancement officiel (aucun engagement de soumission de formulaire fonctionnel pour l'instant)
- [ ] Revoir le lien CTA une fois la page Contact réellement construite (actuellement un placeholder "à construire" ailleurs dans le repo) et une fois une adresse e-mail investisseurs officielle confirmée par le client (envisager un lien `mailto:` en complément)
