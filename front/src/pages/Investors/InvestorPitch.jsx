import { Link } from "react-router-dom";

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
        <p className="investors-pitch__eyebrow">
          <span className="investors-pitch__eyebrow-bar" aria-hidden="true" />
          Relations investisseurs
        </p>

        <h1 className="investors-pitch__title">
          Construire des relations de confiance avec les investisseurs qui
          partagent notre ambition panafricaine
        </h1>

        <p className="investors-pitch__lead">
          Uzima Capital Holdings engage un dialogue structuré et de long terme
          avec les investisseurs institutionnels, family offices, fonds
          d'investissement et partenaires stratégiques qui souhaitent
          accompagner la structuration des infrastructures économiques
          africaines.
        </p>

        <ul className="investors-pitch__audiences">
          {AUDIENCES.map((item) => (
            <li key={item} className="investors-pitch__audience">
              {item}
            </li>
          ))}
        </ul>

        <div className="investors-pitch__actions">
          <Link to="/contact" className="btn btn--on-dark">
            Contacter l'équipe
          </Link>
        </div>

        <p className="investors-pitch__note">
          Les coordonnées dédiées de l'équipe Relations Investisseurs, ainsi
          que la documentation institutionnelle (présentation du groupe,
          structuration, rapports), seront mises à disposition lors du
          lancement officiel d'Uzima Capital Holdings. D'ici là, notre équipe
          reste joignable via la page Contact.
        </p>
      </div>
    </section>
  );
}
