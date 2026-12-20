import Header from "../../components/Header/Header.jsx";
import Footer from "../../components/Footer/Footer.jsx";
import Reveal from "../../components/Reveal/Reveal.jsx";
import ContactInfo from "./ContactInfo.jsx";
import ContactForm from "./ContactForm.jsx";
import { useLang } from "../../i18n/LangContext.jsx";
import { CONTACT_CONTENT } from "./content.js";
import "./Contact.css";

export default function Contact() {
  const lang = useLang();
  const t = CONTACT_CONTENT[lang];

  return (
    <>
      <Header />
      <main className="contact">
        <section className="contact-intro">
          <div className="contact-intro__inner">
            <Reveal as="p" variant="up" className="contact-intro__eyebrow">
              <span className="contact-intro__eyebrow-bar" aria-hidden="true" />
              {t.intro.eyebrow}
            </Reveal>

            <Reveal
              as="h1"
              variant="up"
              delay={80}
              className="contact-intro__title"
            >
              {t.intro.title}
            </Reveal>

            <Reveal
              as="p"
              variant="up"
              delay={160}
              className="contact-intro__text"
            >
              {t.intro.text}
            </Reveal>
          </div>
        </section>

        <section className="contact-main">
          <div className="contact-main__inner">
            <ContactInfo content={t.info} />
            <ContactForm content={t.form} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
