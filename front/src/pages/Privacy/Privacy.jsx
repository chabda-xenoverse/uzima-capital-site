import { Link } from "react-router-dom";
import Header from "../../components/Header/Header.jsx";
import Footer from "../../components/Footer/Footer.jsx";
import Reveal from "../../components/Reveal/Reveal.jsx";
import { useLang } from "../../i18n/LangContext.jsx";
import { localePath } from "../../i18n/localePath.js";
import { PRIVACY_CONTENT } from "./content.js";
import "./Privacy.css";

// Assemble un `section.body` (chaîne simple, ou tableau de segments texte /
// lien / gras — voir content.js) en noeuds React, en résolvant les liens
// internes pour la langue courante.
function renderBody(body, lang) {
  if (typeof body === "string") return body;

  return body.map((part, index) => {
    if (typeof part === "string") return part;

    if (part.type === "link") {
      return (
        <Link key={index} to={localePath(lang, part.to)}>
          {part.text}
        </Link>
      );
    }

    if (part.type === "bold") {
      return <strong key={index}>{part.text}</strong>;
    }

    return null;
  });
}

export default function Privacy() {
  const lang = useLang();
  const t = PRIVACY_CONTENT[lang];

  return (
    <>
      <Header />
      <main className="privacy">
        <section className="privacy-intro">
          <div className="privacy-intro__inner">
            <Reveal as="p" variant="up" className="privacy-intro__eyebrow">
              <span className="privacy-intro__eyebrow-bar" aria-hidden="true" />
              {t.eyebrow}
            </Reveal>

            <Reveal
              as="h1"
              variant="up"
              delay={80}
              className="privacy-intro__title"
            >
              {t.title}
            </Reveal>

            <Reveal
              as="p"
              variant="up"
              delay={160}
              className="privacy-intro__text"
            >
              {t.intro}
            </Reveal>
          </div>
        </section>

        <section className="privacy-body">
          <div className="privacy-body__inner">
            {t.sections.map((section, index) => (
              <Reveal
                as="article"
                key={index}
                variant="up"
                delay={Math.min(index * 60, 240)}
                className="privacy-section"
              >
                <h2 className="privacy-section__title">{section.title}</h2>
                <p className="privacy-section__text">
                  {renderBody(section.body, lang)}
                </p>
              </Reveal>
            ))}

            <Reveal as="p" variant="fade" className="privacy-updated">
              {t.updated}
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
