# front

Frontend React (Vite) de Uzima Capital Holdings.

## Installation

```bash
npm install
npm run dev
```

## Organisation

- `src/pages/` — une page = un dossier (composant + `README.md` décrivant le contenu prévu pour cette page)
- `src/components/` — composants partagés entre pages (header, footer, nav, boutons…) — à construire au fur et à mesure
- `src/styles/theme.css` — variables de couleurs et typographie de la charte graphique à respecter partout

Routing géré avec `react-router-dom` (voir `src/App.jsx`).
