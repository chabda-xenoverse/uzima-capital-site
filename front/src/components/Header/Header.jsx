import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useLang } from "../../i18n/LangContext.jsx";
import { useLanguageLinks } from "../../i18n/useLanguageLinks.js";
import { localePath } from "../../i18n/localePath.js";
import { NAV } from "../../i18n/nav.js";
import "./Header.css";

export default function Header() {
  const [open, setOpen] = useState(false);
  const lang = useLang();
  const t = NAV[lang];
  const languageLinks = useLanguageLinks();

  const navLinks = [
    { to: localePath(lang, "/vision"), label: t.vision },
    { to: localePath(lang, "/activities"), label: t.activities },
    { to: localePath(lang, "/deployment"), label: t.deployment },
    { to: localePath(lang, "/presence"), label: t.presence },
    { to: localePath(lang, "/investors"), label: t.investors },
    { to: localePath(lang, "/contact"), label: t.contact },
  ];

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link
          to={localePath(lang, "/")}
          className="site-header__brand"
          onClick={() => setOpen(false)}
        >
          <span className="site-header__brand-mark">UZIMA</span>
          <span className="site-header__brand-sep" aria-hidden="true" />
          <span className="site-header__brand-full">CAPITAL HOLDINGS</span>
        </Link>

        <nav
          className={"site-header__nav" + (open ? " is-open" : "")}
          aria-label={t.mainNavAriaLabel}
        >
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end
              className={({ isActive }) =>
                "site-header__link" + (isActive ? " site-header__link--active" : "")
              }
              onClick={() => setOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="site-header__actions">
          <details className="language-switcher">
            <summary
              className="language-switcher__summary"
              aria-label={t.languageSwitcherLabel}
            >
              <span aria-hidden="true">🌐</span> {lang.toUpperCase()}
            </summary>
            <ul className="language-switcher__list">
              {languageLinks.map((language) => (
                <li key={language.code}>
                  <Link
                    to={language.href}
                    lang={language.code}
                    className={
                      "language-switcher__option" +
                      (language.code === lang
                        ? " language-switcher__option--active"
                        : "")
                    }
                  >
                    {language.label}
                  </Link>
                </li>
              ))}
            </ul>
          </details>

          <button
            type="button"
            className={"site-header__toggle" + (open ? " is-open" : "")}
            aria-expanded={open}
            aria-label={t.menuAriaLabel}
            onClick={() => setOpen((value) => !value)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
