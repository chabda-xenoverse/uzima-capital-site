import Reveal from "../../components/Reveal/Reveal.jsx";

export default function PresenceIntro({ content }) {
  return (
    <section className="presence-intro">
      <div className="presence-intro__inner">
        <Reveal as="p" variant="up" className="presence-intro__eyebrow">
          <span className="presence-intro__eyebrow-bar" aria-hidden="true" />
          {content.eyebrow}
        </Reveal>

        <Reveal
          as="h1"
          variant="up"
          delay={80}
          className="presence-intro__title"
        >
          {content.title}
        </Reveal>

        <Reveal
          as="p"
          variant="up"
          delay={160}
          className="presence-intro__lead"
        >
          {content.lead}
        </Reveal>
      </div>
    </section>
  );
}
