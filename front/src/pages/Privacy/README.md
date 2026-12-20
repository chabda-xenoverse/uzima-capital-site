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

## À faire avant le vrai lancement

- [ ] Remplacer les sections par les mentions légales réelles (raison
      sociale, SIRET/immatriculation, représentant légal, hébergeur complet)
- [ ] Désigner un contact/responsable pour l'exercice des droits RGPD
- [ ] Mettre à jour cette page dès que le formulaire de contact sera
      réellement connecté à un service d'envoi (décrire precisément la
      durée de conservation et le sous-traitant utilisé)
- [ ] Faire valider le texte final par un juriste
