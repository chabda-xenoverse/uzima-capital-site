# Uzima Capital Holdings — Refonte du site

Refonte du frontend de [www.uzimacapital.com](https://www.uzimacapital.com), en ReactJS.

## Objectif

Repartir sur une base moderne (React + composants par page) tout en **conservant la charte graphique actuelle** (couleurs, typographie). Le contenu actuel du site (textes, sections) sert de référence mais la mise en page sera retravaillée pour être plus "moderne" / qui tape à l'œil.

Le site en production est aujourd'hui une "one-page" (ancre par section : Vision, Activités, Déploiement, Présence, Investisseurs). Pour cette refonte, chaque section devient une page à part (voir `front/src/pages/`), ce qui permettra de les faire évoluer indépendamment. Rien n'empêche de revenir à une one-page plus tard si besoin.

## État actuel

⚠️ Ce commit ne fait que **préparer le repo** (structure de dossiers, charte graphique, README par page). Le développement du contenu réel de chaque page se fera dans un second temps.

## Structure

```
front/                   → tout le code frontend (React)
  src/
    pages/                → un dossier par page, avec son README
      Home/
      Vision/
      Activities/
      Deployment/
      Presence/
      Investors/
      Contact/
    components/           → composants partagés (header, footer, etc.) — à créer
    styles/
      theme.css            → variables de couleurs / typo de la charte graphique
```

## Charte graphique (reprise du site actuel)

Variables extraites de `www.uzimacapital.com/assets/styles.css`, à respecter dans toute nouvelle UI (voir [front/src/styles/theme.css](front/src/styles/theme.css)) :

| Nom | Couleur | Usage observé sur le site actuel |
|---|---|---|
| `--color-navy` | `#002060` | Couleur de marque principale (header, titres, footer, metrics) |
| `--color-red` | `#960000` | Accents (CTA secondaires, labels, numéros de section) |
| `--color-yellow` | `#dca600` | Accent "statut en cours" (puces, liens actifs, bouton investisseurs) |
| `--color-green` | `#385623` | Fonds de section (Hero, Activités, Investisseurs), valeurs |
| `--color-brown` | `#965b00` | Couleur secondaire de la bande "brand spectrum" |
| `--color-grey` | `#d9d9d9` | Neutre clair |
| `--color-blue-grey` | `#b5c1da` | Fond barre de statut, encarts informatifs |
| `--color-ink` | `#222524` | Texte principal |
| `--color-muted` | `#6d736f` | Texte secondaire |
| `--color-paper` | `#f7f8f6` | Fond de section claire (Déploiement) |
| `--color-line` | `#dfe3df` | Bordures / séparateurs |

Police : **Open Sans** (Arial en fallback). Pour le contenu en arabe (RTL), le site actuel utilise `Noto Sans Arabic`.

## Démarrer (une fois le contenu développé)

```bash
cd front
npm install
npm run dev
```

> Node.js n'est pas installé sur cette machine actuellement — à faire avant de lancer les commandes ci-dessus.

## Pages

Voir le README de chaque page dans `front/src/pages/<Page>/README.md` pour le détail du contenu prévu.

## Déploiement (GitHub Pages — automatique)

Le repo est **public** (nécessaire pour GitHub Pages gratuit) et le déploiement est entièrement automatisé via GitHub Actions : chaque push sur `main` déclenche `.github/workflows/deploy.yml`, qui build l'app React (dans `front/`) et la publie sur GitHub Pages. Aucune action manuelle requise une fois le repo poussé.

URL du site : **https://chabda-xenoverse.github.io/uzima-capital-site/**

Détails techniques :
- `front/vite.config.js` fixe `base: "/uzima-capital-site/"` en CI (Pages sert le site sous ce sous-chemin, pas à la racine du domaine).
- Le workflow copie `index.html` vers `404.html` après le build, pour que les routes React Router (`/vision`, `/activities`, etc.) fonctionnent aussi en rechargement direct.
