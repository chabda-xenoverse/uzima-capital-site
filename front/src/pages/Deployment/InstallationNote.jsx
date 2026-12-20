import Reveal from "../../components/Reveal/Reveal.jsx";

export default function InstallationNote({ content }) {
  return (
    <section className="install-note" aria-labelledby="install-note-title">
      <Reveal as="div" variant="up" className="install-note__card">
        <span className="install-note__icon" aria-hidden="true">
          i
        </span>
        <div className="install-note__body">
          <h2 id="install-note-title" className="install-note__title">
            {content.title}
          </h2>
          <p className="install-note__text">{content.text}</p>
        </div>
      </Reveal>
    </section>
  );
}
