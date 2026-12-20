import Header from "../../components/Header/Header.jsx";
import Footer from "../../components/Footer/Footer.jsx";
import Reveal from "../../components/Reveal/Reveal.jsx";
import "./Privacy.css";

const SECTIONS = [
  {
    title: "Qui sommes-nous",
    body: (
      <>
        Uzima Capital Holdings est un groupe d'investissement panafricain en
        phase d'installation institutionnelle (siège en cours d'installation
        à Abidjan, Côte d'Ivoire). Les mentions légales complètes (raison
        sociale, numéro d'immatriculation, représentant légal, responsable de
        la publication) seront publiées sur cette page au lancement officiel
        du groupe.
      </>
    ),
  },
  {
    title: "Données collectées aujourd'hui",
    body: (
      <>
        Le seul endroit du site qui collecte des informations est le{" "}
        <a href="/contact">formulaire de contact</a> (nom, email,
        organisation, message). À ce stade pré-lancement, ce formulaire n'est{" "}
        <strong>relié à aucun service d'envoi ni serveur</strong> : rien de ce
        que vous y saisissez n'est transmis, stocké ou traité, ni par nous ni
        par un tiers. Le reste du site ne collecte aucune autre donnée : pas
        de cookie, pas d'outil de mesure d'audience, pas de traceur
        publicitaire.
      </>
    ),
  },
  {
    title: "Ce qui changera au lancement",
    body: (
      <>
        Lorsque le formulaire de contact sera effectivement connecté à un
        service d'envoi, les données saisies (nom, email, organisation,
        message) seront traitées dans le seul but de répondre à votre
        demande, conservées uniquement le temps nécessaire à ce traitement,
        et ne seront ni vendues ni partagées avec des tiers à des fins
        commerciales. Si le site ajoute un jour des cookies ou outils de
        mesure d'audience, cette page sera mise à jour en conséquence avant
        leur activation.
      </>
    ),
  },
  {
    title: "Vos droits",
    body: (
      <>
        Conformément aux principes applicables en matière de protection des
        données personnelles (notamment ceux du RGPD), vous disposez, une
        fois le groupe officiellement lancé, d'un droit d'accès, de
        rectification, d'effacement et d'opposition concernant toute donnée
        vous concernant. Les modalités précises d'exercice de ces droits
        (contact dédié, délai de réponse) seront détaillées sur cette page au
        lancement officiel.
      </>
    ),
  },
  {
    title: "Hébergement",
    body: (
      <>
        Ce site est hébergé sur GitHub Pages (GitHub, Inc.). Comme tout
        hébergeur web, GitHub Pages peut collecter des informations
        techniques standard liées aux requêtes serveur (adresse IP,
        user-agent) indépendamment de ce site ; se référer à la politique de
        confidentialité de GitHub pour plus de détails.
      </>
    ),
  },
  {
    title: "Nous contacter",
    body: (
      <>
        Pour toute question relative à cette page, utilisez le{" "}
        <a href="/contact">formulaire de contact</a>.
      </>
    ),
  },
];

export default function Privacy() {
  return (
    <>
      <Header />
      <main className="privacy">
        <section className="privacy-intro">
          <div className="privacy-intro__inner">
            <Reveal as="p" variant="up" className="privacy-intro__eyebrow">
              <span className="privacy-intro__eyebrow-bar" aria-hidden="true" />
              Confidentialité
            </Reveal>

            <Reveal
              as="h1"
              variant="up"
              delay={80}
              className="privacy-intro__title"
            >
              Politique de confidentialité
            </Reveal>

            <Reveal
              as="p"
              variant="up"
              delay={160}
              className="privacy-intro__text"
            >
              Uzima Capital Holdings est un groupe en phase de pré-lancement.
              Cette page explique, en toute transparence, ce qui est vrai
              aujourd'hui concernant vos données, et ce qui sera formalisé
              lors du lancement officiel du groupe.
            </Reveal>
          </div>
        </section>

        <section className="privacy-body">
          <div className="privacy-body__inner">
            {SECTIONS.map((section, index) => (
              <Reveal
                as="article"
                key={section.title}
                variant="up"
                delay={Math.min(index * 60, 240)}
                className="privacy-section"
              >
                <h2 className="privacy-section__title">{section.title}</h2>
                <p className="privacy-section__text">{section.body}</p>
              </Reveal>
            ))}

            <Reveal as="p" variant="fade" className="privacy-updated">
              Dernière mise à jour : décembre 2026. Cette page évoluera avant
              le lancement officiel du groupe.
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
