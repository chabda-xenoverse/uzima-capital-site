# Page Home

Page d'accueil. Reprend le contenu du hero + bandeau de statut + metrics clés du site actuel (sections du haut de la one-page actuelle), avec une mise en page plus moderne.

## Contenu de référence (site actuel)

- **Eyebrow** : "Groupe d'investissement panafricain"
- **Titre (H1)** : "Architectes de la transformation économique africaine"
- Paragraphe de mission (court)
- Boutons : "Découvrir notre vision" (→ page Vision) / "Notre installation" (→ scroll ou lien vers Déploiement)
- Tagline en swahili : *"Akili ni mali"* (« L'intelligence est une richesse »)
- Bandeau de statut : "Installation et déploiement en cours" — siège en Côte d'Ivoire
- Carte "phase actuelle" : 3 items (structuration du groupe, installation du siège à Abidjan, formation des équipes), chacun marqué "En cours" / "Déploiement progressif"
- **Chiffres clés** : 54 (économies africaines), 04 (activités stratégiques), 100+ (ans d'ambition), 01 (vision globale)

## Notes de design

- Section hero sur fond `--color-green` (comme sur le site actuel), texte blanc, accent `--color-yellow` pour l'eyebrow et les puces de statut.
- Carte "installation" en blanc, superposée/à côté du hero (pas nécessairement identique à l'actuel — à moderniser).
- Bloc chiffres clés sur fond blanc, séparateurs `--color-line`.

## À faire

- [x] Composant Hero (`Hero.jsx`)
- [x] Composant StatusCard / carte de phase (`StatusPhases.jsx`)
- [x] Composant Metrics / chiffres clés (`Metrics.jsx`)
- [x] Intégrer header/nav + footer communs (`src/components/Header`, `src/components/Footer`)
- [ ] Les autres pages (Vision, Activités, Déploiement, Présence, Investisseurs,
      Contact) n'utilisent pas encore `Header`/`Footer` — à faire page par page.
- [ ] Le lien "Notre installation" pointe vers `/deployment` (pas d'ancre dédiée
      à l'installation sur cette page) — à revoir si une ancre spécifique est
      souhaitée une fois la page Déploiement développée.
- [ ] Vérifier visuellement dans un vrai navigateur une fois Node installé
      (non testable ici : pas de `npm install` / `npm run dev` disponibles sur
      cette machine) — en particulier le chevauchement hero/carte de statut
      sur mobile et les tailles de police `clamp()`.
- [ ] Revue contrôleur : `.metrics` avait un `padding-top` de 180/220/240px qui
      s'ajoutait intégralement en vide blanc *après* la carte de statut (le
      chevauchement hero/carte est géré uniquement par le `margin-top` négatif
      de `.status`, qui ne réserve aucun espace supplémentaire avant
      `.metrics`). Réduit à 100/80/64px — à confirmer visuellement une fois un
      navigateur disponible.
