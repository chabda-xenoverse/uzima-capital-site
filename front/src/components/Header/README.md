# Header

Composant partagé : en-tête du site (wordmark + navigation principale), sticky.

Actuellement intégré sur la page **Home** uniquement (voir `src/pages/Home/Home.jsx`).
Les autres pages (Vision, Activités, Déploiement, Présence, Investisseurs, Contact)
n'utilisent pas encore ce composant — à faire lors du développement de chacune
(il suffit d'importer `Header` et de l'ajouter en haut du rendu, comme dans `Home.jsx`).

Liens de nav actuels : Vision, Activités, Déploiement, Présence, Investisseurs
(`/vision`, `/activities`, `/deployment`, `/presence`, `/investors`). Contact n'est
pas encore dans la nav principale — à décider si on l'ajoute (lien discret ou CTA).
