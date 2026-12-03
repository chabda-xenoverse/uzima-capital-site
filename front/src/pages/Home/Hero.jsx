import { Link } from "react-router-dom";
import Reveal from "../../components/Reveal/Reveal.jsx";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__inner">
        <Reveal as="p" variant="up" className="hero__eyebrow">
          <span className="hero__eyebrow-bar" aria-hidden="true" />
          Groupe d'investissement panafricain
        </Reveal>

        <Reveal as="h1" variant="up" delay={80} className="hero__title">
          Architectes de la transformation économique africaine
        </Reveal>

        <Reveal as="p" variant="up" delay={160} className="hero__mission">
          Nous structurons et déployons les activités stratégiques qui
          construisent l'économie africaine de demain, avec une ambition
          panafricaine et une exigence institutionnelle.
        </Reveal>

        <Reveal as="div" variant="up" delay={240} className="hero__actions">
          <Link to="/vision" className="btn btn--primary">
            Découvrir notre vision
          </Link>
          <Link to="/deployment" className="btn btn--secondary">
            Notre installation
          </Link>
        </Reveal>

        <Reveal as="p" variant="fade" delay={320} className="hero__tagline">
          <em>« Akili ni mali »</em>
          <span className="hero__tagline-note">
            (L'intelligence est une richesse)
          </span>
        </Reveal>
      </div>
    </section>
  );
}
