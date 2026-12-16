import { useState } from "react";
import { ArrowRight, Menu, Search, X } from "lucide-react";
import { Logo } from "./Logo";

const links: [string, string][] = [
  ["Home", "#top"],
  ["Explore Projects", "#projects"],
  ["Find Engineers", "#engineers"],
  ["About", "#about"],
  ["Contact", "#contact"],
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="header">
      <div className="header__logo-box">
        <Logo height={34} />
      </div>

      <nav className={`nav ${open ? "nav--open" : ""}`} aria-label="Main">
        {links.map(([label, href], i) => (
          <a
            key={label}
            href={href}
            className={`nav__link ${i === 0 ? "nav__link--active" : ""}`}
            aria-current={i === 0 ? "page" : undefined}
            onClick={() => setOpen(false)}
          >
            {label}
          </a>
        ))}
        <a href="#start" className="btn btn--primary nav__cta-mobile">
          Get Started <ArrowRight size={16} />
        </a>
      </nav>

      <div className="header__actions">
        <button className="icon-btn" aria-label="Search">
          <Search size={18} strokeWidth={2.1} />
        </button>
        <span className="header__divider" aria-hidden="true" />
        <a href="#start" className="btn btn--primary header__cta">
          Get Started <ArrowRight size={13} strokeWidth={2.4} />
        </a>
        <button
          className="icon-btn header__burger"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  );
}
