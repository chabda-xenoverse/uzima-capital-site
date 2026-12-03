import Reveal from "../../components/Reveal/Reveal.jsx";

export default function PresenceIntro() {
  return (
    <section className="presence-intro">
      <div className="presence-intro__inner">
        <Reveal as="p" variant="up" className="presence-intro__eyebrow">
          <span className="presence-intro__eyebrow-bar" aria-hidden="true" />
          Présence
        </Reveal>

        <Reveal
          as="h1"
          variant="up"
          delay={80}
          className="presence-intro__title"
        >
          Un ancrage africain, une portée mondiale
        </Reveal>

        <Reveal
          as="p"
          variant="up"
          delay={160}
          className="presence-intro__lead"
        >
          Uzima Capital Holdings construit sa présence en partant de
          l'Afrique pour rayonner vers les marchés internationaux : un siège
          en cours d'installation à Abidjan, un déploiement progressif sur le
          continent, et un réseau de partenaires au-delà de ses frontières.
        </Reveal>
      </div>
    </section>
  );
}
