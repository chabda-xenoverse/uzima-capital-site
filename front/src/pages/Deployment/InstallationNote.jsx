import Reveal from "../../components/Reveal/Reveal.jsx";

export default function InstallationNote() {
  return (
    <section className="install-note" aria-labelledby="install-note-title">
      <Reveal as="div" variant="up" className="install-note__card">
        <span className="install-note__icon" aria-hidden="true">
          i
        </span>
        <div className="install-note__body">
          <h2 id="install-note-title" className="install-note__title">
            Une installation progressive
          </h2>
          <p className="install-note__text">
            Le groupe se structure étape par étape, en consolidant chaque
            fondation avant de passer à la suivante. Davantage de détails
            seront communiqués au fur et à mesure que les prochains jalons
            seront atteints.
          </p>
        </div>
      </Reveal>
    </section>
  );
}
