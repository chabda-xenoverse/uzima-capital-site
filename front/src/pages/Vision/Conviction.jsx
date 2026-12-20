import Reveal from "../../components/Reveal/Reveal.jsx";

export default function Conviction({ content }) {
  return (
    <section className="conviction" aria-labelledby="conviction-title">
      <div className="conviction__inner">
        <Reveal as="p" variant="up" className="conviction__eyebrow">
          <span className="conviction__eyebrow-bar" aria-hidden="true" />
          {content.eyebrow}
        </Reveal>

        <div className="conviction__grid">
          <Reveal
            as="h1"
            id="conviction-title"
            variant="up"
            delay={80}
            className="conviction__title"
          >
            {content.title}
          </Reveal>

          <div className="conviction__body">
            <Reveal as="p" variant="up" delay={160} className="conviction__label">
              {content.label}
            </Reveal>

            <Reveal as="p" variant="up" delay={240}>
              {content.paragraph1}
            </Reveal>

            <Reveal as="p" variant="up" delay={320}>
              {content.paragraph2}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
