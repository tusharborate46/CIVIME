import { useEffect, useRef, useState } from "react";
import { NavLink, Link, useNavigate } from "react-router";
import { ArrowRight, ChevronDown, LogOut, Menu, Search, UserRound, X } from "lucide-react";
import { Logo } from "./Logo";
import { CatalogSearch } from "./CatalogSearch";
import { accountInitials, accountName, dashboardPath, readCivimeUser, USER_STORAGE_KEY, type CivimeUser } from "../auth/session";

const links = [
  ["Home", "/"],
  ["Explore Projects", "/projects"],
  ["Find Engineers", "/engineers"],
  ["About", "/about"],
  ["Contact", "/contact"],
];

export function Header({ home }: { home: boolean }) {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [user, setUser] = useState<CivimeUser | null>(() => readCivimeUser());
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
    const refreshUser = () => setUser(readCivimeUser());
    window.addEventListener("storage", refreshUser);
    window.addEventListener("civime-user-change", refreshUser);
    return () => {
      window.removeEventListener("storage", refreshUser);
      window.removeEventListener("civime-user-change", refreshUser);
    };
  }, []);

  const profilePath = `${dashboardPath(user).replace(/\/dashboard$/, "")}/profile`;
  const signedIn = Boolean(user && (user.full_name || user.name));

  function logout() {
    localStorage.removeItem(USER_STORAGE_KEY);
    setUser(null);
    setProfileOpen(false);
    navigate("/", { replace: true });
  }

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
          if (event.key === "Escape") {
            if (profileOpen) setProfileOpen(false);
            if (open) {
              setOpen(false);
              menuButton.current?.focus();
            }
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
            {signedIn ? (
              <div className="header__account">
                <button
                  type="button"
                  className="header__account-button"
                  aria-expanded={profileOpen}
                  aria-label={`Account menu for ${accountName(user)}`}
                  onClick={() => setProfileOpen((value) => !value)}
                >
                  <span className="header__avatar">{accountInitials(user)}</span>
                  <span className="header__account-name">{accountName(user)}</span>
                  <ChevronDown size={15} />
                </button>
                {profileOpen && (
                  <div className="header__account-menu">
                    <Link to={profilePath} onClick={() => setProfileOpen(false)}><UserRound size={16} /> My Profile</Link>
                    <Link to={dashboardPath(user)} onClick={() => setProfileOpen(false)}><ArrowRight size={16} /> My Dashboard</Link>
                    <button type="button" onClick={logout}><LogOut size={16} /> Log out</button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <NavLink to="/login" className="nav__link header__login">Login</NavLink>
                <Link to="/register" className="btn btn--primary header__cta">
                  Get Started <ArrowRight size={13} strokeWidth={2.4} />
                </Link>
              </>
            )}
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
              to={signedIn ? profilePath : "/register"}
              className="btn btn--primary nav__cta-mobile"
              onClick={() => setOpen(false)}
            >
              {signedIn ? "My Profile" : "Get Started"} <ArrowRight size={16} />
            </Link>
          </nav>
        </div>
      </header>
      {searchOpen && <CatalogSearch initialQuery="" onClose={() => setSearchOpen(false)} />}
    </>
  );
}
