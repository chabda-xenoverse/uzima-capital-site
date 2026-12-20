# i18n

Système de traduction maison (pas de librairie type react-i18next — le site
reste volontairement simple, cohérent avec le reste du projet).

## Langues

Voir `languages.js` : français (défaut, sans préfixe d'URL), anglais,
espagnol, portugais, arabe (RTL). Pour ajouter une langue : un seul endroit à
toucher dans `languages.js`, puis renseigner ses traductions dans `nav.js` et
dans le `content.js` de chaque page.

## URLs

- Français : `/`, `/vision`, `/activities`, ...
- Autres langues : préfixées, ex `/es/vision`, `/ar/contact`.

Géré par `App.jsx` (deux arbres de routes, un sans préfixe et un sous
`/:lang`), tous deux enveloppés par `LangLayout` (`LangContext.jsx`), qui
pose `lang`/`dir` sur `<html>` et fournit la langue active via `useLang()`.

## Convention pour chaque page

Chaque dossier de page a un `content.js` qui exporte un objet
`{ fr: {...}, en: {...}, es: {...}, pt: {...}, ar: {...} }`, avec la même
forme (mêmes clés) dans les 5 langues. Le composant de page (et ses
sous-composants) ne contiennent **aucun texte en dur** : ils reçoivent leurs
chaînes via `const content = PAGE_CONTENT[useLang()]` puis les passent en
props aux sous-composants (voir `src/pages/Home/` comme référence : `Home.jsx`
lit `useLang()` une seule fois et distribue `content.hero`, `content.status`,
`content.metrics` à `Hero`/`StatusPhases`/`Metrics`).

Pour les liens internes, utiliser `localePath(lang, "/vision")` (jamais de
chemin en dur comme `"/vision"`) pour rester dans la bonne langue.

## Arabe (RTL)

- `dir="rtl"` est posé automatiquement sur `<html>` par `LangLayout` —
  les overrides RTL globaux sont dans `src/styles/rtl.css`.
- Les traductions arabes de ce commit sont un **premier jet** (arabe
  standard moderne), pas relues par un locuteur natif — comme pour la page
  Politique de confidentialité, à faire valider avant un vrai lancement.
- Penser aux éléments directionnels (flèches "→", icônes de navigation) :
  vérifier qu'ils ont du sens une fois le layout inversé, et les flipper en
  CSS si besoin (`[dir="rtl"] .ma-fleche { transform: scaleX(-1); }`).

## Sélecteur de langue

`useLanguageLinks()` (`useLanguageLinks.js`) renvoie, pour la page courante,
le lien vers la même page dans chacune des 5 langues — utilisé par le
sélecteur de langue dans le Header.
