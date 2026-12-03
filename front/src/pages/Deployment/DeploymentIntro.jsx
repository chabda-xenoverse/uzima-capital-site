import Reveal from "../../components/Reveal/Reveal.jsx";

export default function DeploymentIntro() {
  return (
    <section className="deployment-intro">
      <div className="deployment-intro__inner">
        <Reveal as="p" variant="up" className="deployment-intro__eyebrow">
          <span className="deployment-intro__eyebrow-bar" aria-hidden="true" />
          Déploiement
        </Reveal>

        <Reveal
          as="h1"
          variant="up"
          delay={80}
          className="deployment-intro__title"
        >
          La feuille de route d'installation du groupe
        </Reveal>

        <Reveal
          as="p"
          variant="up"
          delay={160}
          className="deployment-intro__text"
        >
          Uzima Capital Holdings se structure de façon progressive et
          méthodique, étape par étape, afin de bâtir des fondations
          institutionnelles solides avant d'étendre ses activités à
          l'échelle panafricaine.
        </Reveal>
      </div>
    </section>
  );
}
