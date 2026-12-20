import Reveal from "../../components/Reveal/Reveal.jsx";

export default function StatusPhases({ content }) {
  return (
    <section className="status" aria-labelledby="status-title">
      <Reveal as="div" variant="scale" className="status__card">
        <div className="status__header">
          <h2 id="status-title" className="status__title">
            {content.title}
          </h2>
          <p className="status__note">{content.note}</p>
        </div>

        <ol className="status__phases">
          {content.phases.map((phase, index) => (
            <Reveal
              as="li"
              key={phase.title}
              variant="up"
              delay={index * 90}
              className="status__phase"
            >
              <span
                className={"status__pill status__pill--" + phase.tone}
              >
                {phase.status}
              </span>
              <span className="status__phase-title">{phase.title}</span>
            </Reveal>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}
