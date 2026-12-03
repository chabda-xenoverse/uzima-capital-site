import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__inner">
        <p className="hero__eyebrow">
          <span className="hero__eyebrow-bar" aria-hidden="true" />
          Groupe d'investissement panafricain
        </p>

        <h1 className="hero__title">
          Architectes de la transformation économique africaine
        </h1>

        <p className="hero__mission">
          Nous structurons et déployons les activités stratégiques qui
          construisent l'économie africaine de demain, avec une ambition
          panafricaine et une exigence institutionnelle.
        </p>

        <div className="hero__actions">
          <Link to="/vision" className="btn btn--primary">
            Découvrir notre vision
          </Link>
          <Link to="/deployment" className="btn btn--secondary">
            Notre installation
          </Link>
        </div>

        <p className="hero__tagline">
          <em>« Akili ni mali »</em>
          <span className="hero__tagline-note">
            (L'intelligence est une richesse)
          </span>
        </p>
      </div>
    </section>
  );
}
