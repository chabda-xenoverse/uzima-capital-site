import Reveal from "../../components/Reveal/Reveal.jsx";

export default function ActivitiesIntro() {
  return (
    <section className="activities-intro">
      <div className="activities-intro__inner">
        <div className="activities-intro__top">
          <div className="activities-intro__heading-block">
            <Reveal as="p" variant="up" className="activities-intro__eyebrow">
              <span className="activities-intro__eyebrow-bar" aria-hidden="true" />
              Nos métiers
            </Reveal>
            <Reveal as="h1" variant="up" delay={80} className="activities-intro__title">
              Quatre métiers, une même discipline d'exécution
            </Reveal>
          </div>

          <Reveal as="p" variant="up" delay={160} className="activities-intro__lead">
            Conseil, capital, flux physiques et actifs réels : nous opérons
            quatre lignes de métier complémentaires, reliées par une même
            rigueur institutionnelle et une même ambition panafricaine.
          </Reveal>
        </div>
      </div>
    </section>
  );
}
