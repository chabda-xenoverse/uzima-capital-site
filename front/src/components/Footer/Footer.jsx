import { Link } from "react-router-dom";
import "./Footer.css";

const NAV_LINKS = [
  { to: "/vision", label: "Vision" },
  { to: "/activities", label: "Activités" },
  { to: "/deployment", label: "Déploiement" },
  { to: "/presence", label: "Présence" },
  { to: "/investors", label: "Investisseurs" },
  { to: "/contact", label: "Contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__brand-block">
          <p className="site-footer__brand">UZIMA CAPITAL HOLDINGS</p>
          <p className="site-footer__tagline">
            Groupe d'investissement panafricain — bâtir les infrastructures
            économiques du continent.
          </p>
        </div>

        <nav className="site-footer__nav" aria-label="Navigation du pied de page">
          {NAV_LINKS.map((link) => (
            <Link key={link.to} to={link.to} className="site-footer__link">
              {link.label}
            </Link>
          ))}
        </nav>
      </div>

      <div className="site-footer__bottom">
        <p>© {year} Uzima Capital Holdings. Tous droits réservés.</p>
        <p>Siège en cours d'installation — Abidjan, Côte d'Ivoire.</p>
        <Link to="/privacy" className="site-footer__legal-link">
          Politique de confidentialité
        </Link>
      </div>
    </footer>
  );
}
