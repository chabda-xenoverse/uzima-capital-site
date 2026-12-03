# Page Contact

⚠️ Cette page **n'existe pas encore** sur le site actuel (le site actuel indique seulement que "les coordonnées et documents investisseurs seront ajoutés au lancement officiel"). Elle est proposée ici comme ajout pour la refonte, **à valider avec le client avant mise en production** — voir la case non cochée ci-dessous, volontairement conservée tant que la question n'est pas tranchée.

## Contenu implémenté

- Intro éditoriale (`Contact.jsx`) : accroche "Contact" + titre + paragraphe de positionnement (groupe en pré-lancement, ton institutionnel, pas commercial).
- `ContactInfo.jsx` : bloc siège (Abidjan, Côte d'Ivoire — siège en cours d'installation), mention honnête qu'aucune adresse/téléphone/email réel n'est publié avant le lancement officiel, et une liste courte de cadrage Investisseurs / Partenariats / Presse (pas de sur-construction, pas de routage réel par catégorie).
- `ContactForm.jsx` : formulaire contrôlé (nom, email, organisation, message) avec `useState`. **Important : aucun backend n'est branché.** `handleSubmit` fait uniquement `preventDefault()` puis affiche un état de confirmation local ("message bien reçu"). Aucune requête réseau, aucun appel API/externe. Ceci est documenté par un commentaire dans le code juste au-dessus de `handleSubmit`.
- `Contact.css` : styles isolés à la page, variables `theme.css` uniquement, fond `--color-paper`/blanc, titres `--color-navy`, CTA `.btn--primary` (jaune) — convention reprise de Home/Vision (classes `.btn`/`.btn--primary`/`.btn--secondary` dupliquées localement, comme autorisé par le brief).

## Notes de design

- Cohérent avec le reste du site : fond clair, titres `--color-navy`, CTA `--color-yellow`.
- Structure en deux colonnes sur desktop (infos à gauche, formulaire en carte blanche surélevée à droite), empilée en mobile.

## À faire

- [ ] **Confirmer avec le client si cette page doit vraiment être créée** (ou si on reste sur le renvoi vers la section Investisseurs) — question ouverte, non résolue par cette implémentation.
- [x] Définir le besoin réel (formulaire simple + bloc d'infos honnête, sans coordonnées fictives).
- [x] Composant ContactForm (présentatif uniquement, non branché à un backend réel — à faire avant une mise en production si cette page est validée).
- [ ] Si la page est validée pour la prod : brancher le formulaire sur un vrai service d'envoi (API interne, Formspree, etc.) et ajouter une protection anti-spam basique.
