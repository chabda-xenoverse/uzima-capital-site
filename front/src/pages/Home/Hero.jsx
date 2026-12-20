import { Link } from "react-router-dom";
import Reveal from "../../components/Reveal/Reveal.jsx";
import { useLang } from "../../i18n/LangContext.jsx";
import { localePath } from "../../i18n/localePath.js";

export default function Hero({ content }) {
  const lang = useLang();

  return (
    <section className="hero">
      <div className="hero__inner">
        <Reveal as="p" variant="up" className="hero__eyebrow">
          <span className="hero__eyebrow-bar" aria-hidden="true" />
          {content.eyebrow}
        </Reveal>

        <Reveal as="h1" variant="up" delay={80} className="hero__title">
          {content.title}
        </Reveal>

        <Reveal as="p" variant="up" delay={160} className="hero__mission">
          {content.mission}
        </Reveal>

        <Reveal as="div" variant="up" delay={240} className="hero__actions">
          <Link to={localePath(lang, "/vision")} className="btn btn--primary">
            {content.ctaVision}
          </Link>
          <Link
            to={localePath(lang, "/deployment")}
            className="btn btn--secondary"
          >
            {content.ctaDeployment}
          </Link>
        </Reveal>

        <Reveal as="p" variant="fade" delay={320} className="hero__tagline">
          <em>« Akili ni mali »</em>
          <span className="hero__tagline-note">{content.taglineNote}</span>
        </Reveal>
      </div>
    </section>
  );
}
