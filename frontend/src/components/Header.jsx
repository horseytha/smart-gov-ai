import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/smartgov-ai", label: "🚀 SmartGov AI" },
    { to: "/#services", label: "Individual Services" },
    { to: "/#about", label: "About" },
    { to: "/#how-it-works", label: "Help" },
  ];

  function handleAnchorNav(e, to) {
    if (to.includes("#")) {
      e.preventDefault();
      const [path, hash] = to.split("#");
      if (window.location.pathname !== "/" && path === "/") {
        navigate("/");
        setTimeout(() => {
          document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" });
        }, 100);
      } else {
        document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" });
      }
      setMenuOpen(false);
    } else {
      setMenuOpen(false);
    }
  }

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link to="/" className="header-brand" onClick={() => setMenuOpen(false)}>
          <div className="brand-emblem">
            <span className="emblem-icon">🏛</span>
          </div>
          <div className="brand-text">
            <span className="brand-name">SmartGov AI</span>
            <span className="brand-sub">Digital Governance Ecosystem</span>
          </div>
        </Link>

        <nav className={`header-nav${menuOpen ? " nav-open" : ""}`}>
          {navLinks.map((link) => (
            link.to.includes("#") ? (
              <a
                key={link.to}
                href={link.to}
                className="nav-link"
                onClick={(e) => handleAnchorNav(e, link.to)}
              >
                {link.label}
              </a>
            ) : (
              <Link
                key={link.to}
                to={link.to}
                className="nav-link"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            )
          ))}
          <Link
            to="/smartgov-ai"
            className="nav-cta"
            onClick={() => setMenuOpen(false)}
          >
            🚀 Ask SmartGov AI
          </Link>
        </nav>

        <button
          className="hamburger"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Toggle navigation"
        >
          <span className={`ham-line${menuOpen ? " open" : ""}`} />
          <span className={`ham-line${menuOpen ? " open" : ""}`} />
          <span className={`ham-line${menuOpen ? " open" : ""}`} />
        </button>
      </div>
    </header>
  );
}
