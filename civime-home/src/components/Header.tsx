import { useEffect, useRef, useState } from "react";
import { NavLink, Link } from "react-router";
import { ArrowRight, Menu, Search, X } from "lucide-react";
import { Logo } from "./Logo";
import { CatalogSearch } from "./CatalogSearch";

const links = [
  ["Home", "/"],
  ["Explore Projects", "/projects"],
  ["Find Engineers", "/engineers"],
  ["About", "/about"],
  ["Contact", "/contact"],
];

export function Header({ home }: { home: boolean }) {
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(window.scrollY > 8);
  const menuButton = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    function closeOutside(event: Event) {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
    };
  }, [open]);

  return (
    <>
      <header
        ref={header}
        className={`site-header ${home && !scrolled ? "site-header--hero" : ""}`}
        onKeyDown={(event) => {
          if (event.key === "Escape" && open) {
            setOpen(false);
            menuButton.current?.focus();
          }
        }}
      >
        <div className="header">
          <Logo />
          <div className="header__actions">
            <button
              className="icon-btn"
              type="button"
              aria-haspopup="dialog"
              aria-label="Search CIVIME"
              onClick={() => {
                setOpen(false);
                setSearchOpen(true);
              }}
            >
              <Search size={18} strokeWidth={2.1} />
            </button>
            <span className="header__divider" aria-hidden="true" />
            <NavLink to="/login" className="nav__link header__login">
              Login
            </NavLink>
            <Link to="/register" className="btn btn--primary header__cta">
              Get Started <ArrowRight size={13} strokeWidth={2.4} />
            </Link>
            <button
              ref={menuButton}
              type="button"
              className="icon-btn header__burger"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-controls="main-nav"
              aria-expanded={open}
              onClick={() => setOpen(!open)}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>

          <nav id="main-nav" className={`nav ${open ? "nav--open" : ""}`} aria-label="Main navigation">
            {links.map(([label, path]) => (
              <NavLink
                key={path}
                to={path}
                end={path === "/"}
                className="nav__link"
                onClick={() => setOpen(false)}
              >
                {label}
              </NavLink>
            ))}
            <Link
              to="/register"
              className="btn btn--primary nav__cta-mobile"
              onClick={() => setOpen(false)}
            >
              Get Started <ArrowRight size={16} />
            </Link>
          </nav>
        </div>
      </header>
      {searchOpen && <CatalogSearch initialQuery="" onClose={() => setSearchOpen(false)} />}
    </>
  );
}
