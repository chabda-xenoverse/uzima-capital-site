import Header from "../../components/Header/Header.jsx";
import Footer from "../../components/Footer/Footer.jsx";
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
            <p className="contact-intro__eyebrow">
              <span className="contact-intro__eyebrow-bar" aria-hidden="true" />
              Contact
            </p>

            <h1 className="contact-intro__title">Nous contacter</h1>

            <p className="contact-intro__text">
              Uzima Capital Holdings est un groupe d'investissement
              panafricain en phase d'installation institutionnelle. Avant
              notre lancement officiel, cette page permet d'entrer en
              relation avec le groupe — nous traitons chaque message avec la
              même rigueur que celle qui guide notre déploiement.
            </p>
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
