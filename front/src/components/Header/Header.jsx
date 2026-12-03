import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import "./Header.css";

const NAV_LINKS = [
  { to: "/vision", label: "Vision" },
  { to: "/activities", label: "Activités" },
  { to: "/deployment", label: "Déploiement" },
  { to: "/presence", label: "Présence" },
  { to: "/investors", label: "Investisseurs" },
  { to: "/contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link to="/" className="site-header__brand" onClick={() => setOpen(false)}>
          <span className="site-header__brand-mark">UZIMA</span>
          <span className="site-header__brand-sep" aria-hidden="true" />
          <span className="site-header__brand-full">CAPITAL HOLDINGS</span>
        </Link>

        <button
          type="button"
          className={"site-header__toggle" + (open ? " is-open" : "")}
          aria-expanded={open}
          aria-label="Ouvrir le menu de navigation"
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav
          className={"site-header__nav" + (open ? " is-open" : "")}
          aria-label="Navigation principale"
        >
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                "site-header__link" + (isActive ? " site-header__link--active" : "")
              }
              onClick={() => setOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
