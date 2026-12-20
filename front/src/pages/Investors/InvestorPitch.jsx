import { Link } from "react-router-dom";
import Reveal from "../../components/Reveal/Reveal.jsx";
import { useLang } from "../../i18n/LangContext.jsx";
import { localePath } from "../../i18n/localePath.js";

export default function InvestorPitch({ content }) {
  const lang = useLang();

  return (
    <section className="investors-pitch">
      <div className="investors-pitch__inner">
        <Reveal as="p" variant="up" className="investors-pitch__eyebrow">
          <span className="investors-pitch__eyebrow-bar" aria-hidden="true" />
          {content.eyebrow}
        </Reveal>

        <Reveal
          as="h1"
          variant="up"
          delay={80}
          className="investors-pitch__title"
        >
          {content.title}
        </Reveal>

        <Reveal
          as="p"
          variant="up"
          delay={160}
          className="investors-pitch__lead"
        >
          {content.lead}
        </Reveal>

        <Reveal
          as="ul"
          variant="up"
          delay={240}
          className="investors-pitch__audiences"
        >
          {content.audiences.map((item) => (
            <li key={item} className="investors-pitch__audience">
              {item}
            </li>
          ))}
        </Reveal>

        <Reveal
          as="div"
          variant="up"
          delay={320}
          className="investors-pitch__actions"
        >
          <Link to={localePath(lang, "/contact")} className="btn btn--on-dark">
            {content.cta}
          </Link>
        </Reveal>

        <Reveal
          as="p"
          variant="up"
          delay={400}
          className="investors-pitch__note"
        >
          {content.note}
        </Reveal>
      </div>
    </section>
  );
}
