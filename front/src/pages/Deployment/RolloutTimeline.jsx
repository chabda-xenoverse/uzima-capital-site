import Reveal from "../../components/Reveal/Reveal.jsx";

export default function RolloutTimeline({ content }) {
  return (
    <section className="rollout" aria-labelledby="rollout-title">
      <div className="rollout__inner">
        <Reveal as="h2" variant="up" id="rollout-title" className="rollout__title">
          {content.title}
        </Reveal>

        <ol className="rollout__list">
          {content.steps.map((step, index) => (
            <Reveal
              as="li"
              key={step.number}
              variant="up"
              delay={index * 110}
              className="rollout__item"
            >
              <div className="rollout__marker-col">
                <span className="rollout__marker">{step.number}</span>
                <span className="rollout__line" aria-hidden="true" />
              </div>

              <div className="rollout__content">
                <span className={"pill pill--" + step.tone}>
                  {step.status}
                </span>
                <h3 className="rollout__step-title">{step.title}</h3>
                <p className="rollout__step-desc">{step.description}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
