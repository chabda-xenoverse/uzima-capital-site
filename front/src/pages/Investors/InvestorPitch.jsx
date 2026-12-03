import { Link } from "react-router-dom";
import Reveal from "../../components/Reveal/Reveal.jsx";

const AUDIENCES = [
  "Investisseurs institutionnels",
  "Family offices",
  "Fonds d'investissement",
  "Partenaires stratégiques",
];

export default function InvestorPitch() {
  return (
    <section className="investors-pitch">
      <div className="investors-pitch__inner">
        <Reveal as="p" variant="up" className="investors-pitch__eyebrow">
          <span className="investors-pitch__eyebrow-bar" aria-hidden="true" />
          Relations investisseurs
        </Reveal>

        <Reveal
          as="h1"
          variant="up"
          delay={80}
          className="investors-pitch__title"
        >
          Construire des relations de confiance avec les investisseurs qui
          partagent notre ambition panafricaine
        </Reveal>

        <Reveal
          as="p"
          variant="up"
          delay={160}
          className="investors-pitch__lead"
        >
          Uzima Capital Holdings engage un dialogue structuré et de long terme
          avec les investisseurs institutionnels, family offices, fonds
          d'investissement et partenaires stratégiques qui souhaitent
          accompagner la structuration des infrastructures économiques
          africaines.
        </Reveal>

        <Reveal
          as="ul"
          variant="up"
          delay={240}
          className="investors-pitch__audiences"
        >
          {AUDIENCES.map((item) => (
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
          <Link to="/contact" className="btn btn--on-dark">
            Contacter l'équipe
          </Link>
        </Reveal>

        <Reveal
          as="p"
          variant="up"
          delay={400}
          className="investors-pitch__note"
        >
          Les coordonnées dédiées de l'équipe Relations Investisseurs, ainsi
          que la documentation institutionnelle (présentation du groupe,
          structuration, rapports), seront mises à disposition lors du
          lancement officiel d'Uzima Capital Holdings. D'ici là, notre équipe
          reste joignable via la page Contact.
        </Reveal>
      </div>
    </section>
  );
}
