import Reveal from "../../components/Reveal/Reveal.jsx";

export default function ActivitiesIntro({ content }) {
  return (
    <section className="activities-intro">
      <div className="activities-intro__inner">
        <div className="activities-intro__top">
          <div className="activities-intro__heading-block">
            <Reveal as="p" variant="up" className="activities-intro__eyebrow">
              <span className="activities-intro__eyebrow-bar" aria-hidden="true" />
              {content.eyebrow}
            </Reveal>
            <Reveal as="h1" variant="up" delay={80} className="activities-intro__title">
              {content.title}
            </Reveal>
          </div>

          <Reveal as="p" variant="up" delay={160} className="activities-intro__lead">
            {content.lead}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
