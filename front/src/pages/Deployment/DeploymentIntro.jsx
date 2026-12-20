import Reveal from "../../components/Reveal/Reveal.jsx";

export default function DeploymentIntro({ content }) {
  return (
    <section className="deployment-intro">
      <div className="deployment-intro__inner">
        <Reveal as="p" variant="up" className="deployment-intro__eyebrow">
          <span className="deployment-intro__eyebrow-bar" aria-hidden="true" />
          {content.eyebrow}
        </Reveal>

        <Reveal
          as="h1"
          variant="up"
          delay={80}
          className="deployment-intro__title"
        >
          {content.title}
        </Reveal>

        <Reveal
          as="p"
          variant="up"
          delay={160}
          className="deployment-intro__text"
        >
          {content.text}
        </Reveal>
      </div>
    </section>
  );
}
