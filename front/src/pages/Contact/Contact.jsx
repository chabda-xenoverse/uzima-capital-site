import Header from "../../components/Header/Header.jsx";
import Footer from "../../components/Footer/Footer.jsx";
import Reveal from "../../components/Reveal/Reveal.jsx";
import ContactInfo from "./ContactInfo.jsx";
import ContactForm from "./ContactForm.jsx";
import "./Contact.css";

export default function Contact() {
  return (
    <>
      <Header />
      <main className="contact">
        <section className="contact-intro">
          <div className="contact-intro__inner">
            <Reveal as="p" variant="up" className="contact-intro__eyebrow">
              <span className="contact-intro__eyebrow-bar" aria-hidden="true" />
              Contact
            </Reveal>

            <Reveal
              as="h1"
              variant="up"
              delay={80}
              className="contact-intro__title"
            >
              Nous contacter
            </Reveal>

            <Reveal
              as="p"
              variant="up"
              delay={160}
              className="contact-intro__text"
            >
              Uzima Capital Holdings est un groupe d'investissement
              panafricain en phase d'installation institutionnelle. Avant
              notre lancement officiel, cette page permet d'entrer en
              relation avec le groupe — nous traitons chaque message avec la
              même rigueur que celle qui guide notre déploiement.
            </Reveal>
          </div>
        </section>

        <section className="contact-main">
          <div className="contact-main__inner">
            <ContactInfo />
            <ContactForm />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
