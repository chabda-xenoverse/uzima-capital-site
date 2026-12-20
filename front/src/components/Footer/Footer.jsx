import { Link } from "react-router-dom";
import { useLang } from "../../i18n/LangContext.jsx";
import { localePath } from "../../i18n/localePath.js";
import { NAV } from "../../i18n/nav.js";
import "./Footer.css";

export default function Footer() {
  const lang = useLang();
  const t = NAV[lang];
  const year = new Date().getFullYear();

  const navLinks = [
    { to: localePath(lang, "/vision"), label: t.vision },
    { to: localePath(lang, "/activities"), label: t.activities },
    { to: localePath(lang, "/deployment"), label: t.deployment },
    { to: localePath(lang, "/presence"), label: t.presence },
    { to: localePath(lang, "/investors"), label: t.investors },
    { to: localePath(lang, "/contact"), label: t.contact },
  ];

  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__brand-block">
          <p className="site-footer__brand">UZIMA CAPITAL HOLDINGS</p>
          <p className="site-footer__tagline">{t.footerTagline}</p>
        </div>

        <nav className="site-footer__nav" aria-label={t.footerNavAriaLabel}>
          {navLinks.map((link) => (
            <Link key={link.to} to={link.to} className="site-footer__link">
              {link.label}
            </Link>
          ))}
        </nav>
      </div>

      <div className="site-footer__bottom">
        <p>{t.footerRights(year)}</p>
        <p>{t.footerSiege}</p>
        <Link
          to={localePath(lang, "/privacy")}
          className="site-footer__legal-link"
        >
          {t.privacy}
        </Link>
      </div>
    </footer>
  );
}
