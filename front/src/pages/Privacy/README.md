# Page Privacy (Politique de confidentialité)

Page ajoutée hors du scope initial des 7 pages, à la demande du client
("les politiques de confidentialité sont-elles gérées ?"). N'existe pas
non plus sur le site actuel en production.

## Principe

Comme pour Contact/Investisseurs : **honnêteté pré-lancement** plutôt qu'un
faux document juridique définitif. On ne fabrique aucune information légale
réelle (numéro d'immatriculation, nom du responsable de traitement/DPO,
adresse légale précise) — ces éléments devront être fournis par le client
ou son juriste avant le lancement officiel.

## Contenu actuel

- Qui sommes-nous (mentions légales complètes à venir)
- Données collectées aujourd'hui : uniquement via le formulaire de contact,
  et explicitement **non transmises** (le formulaire n'est relié à aucun
  backend — voir `src/pages/Contact/ContactForm.jsx`), pas de cookies/traceurs
- Ce qui changera au lancement (engagement de principe, pas de détails
  fabriqués)
- Droits des personnes (référence générale RGPD, modalités à détailler au
  lancement)
- Hébergement (GitHub Pages, mentionné factuellement)
- Contact

## Intégration

- Route `/privacy`, ajoutée dans `App.jsx`.
- Lien ajouté dans le pied de page (`Footer.jsx`), pas dans la navigation
  principale du `Header` — convention habituelle : les pages légales vont
  dans le footer, pas le menu principal.
- Reprend Header/Footer/Reveal comme les autres pages, palette de
  `theme.css` uniquement.

## Internationalisation

- Même pattern que la page Home (voir `front/src/i18n/README.md` et
  `front/src/pages/Home/content.js`) : tout le texte (eyebrow, titre, intro,
  les 6 sections, note de mise à jour) vit dans `content.js`
  (`PRIVACY_CONTENT`), avec une clé par langue (fr/en/es/pt/ar). `Privacy.jsx`
  lit `const lang = useLang(); const t = PRIVACY_CONTENT[lang];` et ne
  contient plus aucun texte en dur.
- Les deux sections avec lien interne/texte en gras ("Données collectées
  aujourd'hui", "Nous contacter") utilisent un `body` sous forme de tableau
  de segments (`{ type: "link", to, text }` / `{ type: "bold", text }`) au
  lieu d'une chaîne simple, assemblé par `Privacy.jsx`. Le lien vers
  `/contact` passe par `localePath(lang, "/contact")` pour rester correct
  dans toutes les langues.
- Le texte fr est repris mot pour mot de la version approuvée ; en/es/pt
  traduits fidèlement en conservant exactement les mêmes affirmations
  (aucune précision juridique ajoutée ou retirée — voir principe
  d'honnêteté ci-dessus).
- La traduction arabe (RTL) est un premier jet : à faire relire par un
  locuteur natif avant mise en production, comme le reste du site.
- `Privacy.css` ne contenait aucune propriété directionnelle physique
  (`padding-left/right`, `border-left/right`, `text-align: left/right`) —
  vérifié, rien à convertir en logique pour le RTL.

## À faire avant le vrai lancement

- [ ] Remplacer les sections par les mentions légales réelles (raison
      sociale, SIRET/immatriculation, représentant légal, hébergeur complet)
      — dans les 5 langues de `content.js`
- [ ] Désigner un contact/responsable pour l'exercice des droits RGPD
- [ ] Mettre à jour cette page dès que le formulaire de contact sera
      réellement connecté à un service d'envoi (décrire precisément la
      durée de conservation et le sous-traitant utilisé)
- [ ] Faire valider le texte final par un juriste (toutes langues)
- [ ] Faire relire la traduction arabe par un locuteur natif
