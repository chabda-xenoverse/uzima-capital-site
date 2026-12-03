# Page Deployment (Déploiement)

Correspond à la section "03 Déploiement" du site actuel : la feuille de route d'installation du groupe.

## Contenu de référence (site actuel)

4 étapes ("rollout") :

1. Structuration du groupe (gouvernance, plateformes légales et financières)
2. Installation du siège à Abidjan, Côte d'Ivoire
3. Formation des équipes
4. Expansion internationale (étape suivante)

Chaque étape a un statut ("En cours" / à venir), avec un marqueur visuel (point actif en `--color-yellow`).

Encart supplémentaire sur le site actuel : note d'information sur l'installation (fond `--color-blue-grey`).

## Notes de design

- Fond clair `--color-paper`.
- Timeline/stepper à moderniser (le site actuel utilise une liste de lignes avec marqueur à gauche) — possibilité de timeline horizontale ou verticale plus visuelle.

## À faire

- [x] Composant RolloutStep / Timeline (`RolloutTimeline.jsx`) — stepper
      vertical avec marqueurs numérotés (01–04), ligne de connexion et pills
      de statut (actif = jaune, progression = bleu-gris, à venir = contour
      gris neutre).
- [x] Composant InfoNote (encart note d'installation) (`InstallationNote.jsx`)
      — fond `--color-blue-grey`, texte navy.
- [x] Composant DeploymentIntro (`DeploymentIntro.jsx`) — eyebrow "Déploiement"
      + titre + paragraphe d'intro, sur fond `--color-paper`.
- [x] Intégration `Header` / `Footer` communs dans `Deployment.jsx`.
- [ ] Vérifier visuellement dans un vrai navigateur une fois Node installé
      (non testable ici : pas de `npm install` / `npm run dev` disponibles sur
      cette machine) — en particulier l'alignement des cercles/ligne du
      stepper et le passage en colonne de l'encart note sur mobile.
