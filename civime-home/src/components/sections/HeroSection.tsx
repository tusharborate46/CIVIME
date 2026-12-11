import { useState } from "react";
import { ArrowUpRight, HardHat, Search } from "lucide-react";
import { FadeIn } from "../motion/FadeIn";
import heroBg from "../../assets/hero-building.jpg";
import civimeLogo from "../../assets/civime-logo.png";
import cardLookingImg from "../../assets/card-looking.png";
import cardEngineerImg from "../../assets/card-engineer.png";

export function Logo() {
  return (
    <a href="#top" className="logo" aria-label="CIVIME home">
      <img src={civimeLogo} alt="CIVIME" className="logo__img" />
    </a>
  );
}

function AvatarFaces() {
  return (
    <div className="faces" aria-hidden="true">
      <span className="face-avatar face-avatar--1">
        <svg viewBox="0 0 36 36">
          <circle cx="18" cy="18" r="18" fill="#d9c6b0" />
          <circle cx="18" cy="14" r="6" fill="#7c5338" />
          <path d="M8 32c1-6 5-9 10-9s9 3 10 9" fill="#23372c" />
        </svg>
      </span>
      <span className="face-avatar face-avatar--2">
        <svg viewBox="0 0 36 36">
          <circle cx="18" cy="18" r="18" fill="#e5d4c0" />
          <circle cx="18" cy="14" r="5.5" fill="#9c6b4d" />
          <path d="M9 32c1-5.5 4.5-8.5 9-8.5s8 3 9 8.5" fill="#4f6454" />
        </svg>
      </span>
      <span className="face-avatar face-avatar--3">
        <svg viewBox="0 0 36 36">
          <circle cx="18" cy="18" r="18" fill="#d6c5ae" />
          <path d="M11 12c1-4 4-6 7-6s6 2 7 6z" fill="#e8aa2a" />
          <circle cx="18" cy="15" r="5.2" fill="#8b5e42" />
          <path d="M8.5 32c1-5.5 4.5-8.5 9.5-8.5s8.5 3 9.5 8.5" fill="#1d3a2e" />
        </svg>
      </span>
    </div>
  );
}

export function HeroSection() {
  const [menuOpen, setMenuOpen] = useState(false);
  const links: [string, string][] = [
    ["Home", "#top"],
    ["Explore", "#explore"],
    ["How It Works", "#showcase"],
    ["For Engineers", "#projects"],
    ["About", "#about"],
  ];

  return (
    <section className="hero" id="top">
      {/* Layer 0: Full-bleed background architectural image */}
      <img
        src={heroBg}
        alt=""
        aria-hidden="true"
        className="hero-bg"
      />

      {/* Layer 1: Massive CIVIME wordmark sitting behind the building roof overhang */}
      <div className="wordmark-wrap" aria-hidden="true">
        <FadeIn immediate delay={0.15} y={36}>
          <div className="wordmark">CIVIME</div>
        </FadeIn>
      </div>

      {/* Layer 2: Foreground building roof cutout so bottom-right of CIVIME tucks behind roofline */}
      <svg
        className="hero-fg-building"
        viewBox="0 0 2688 1512"
        preserveAspectRatio="xMidYMid slice"
        role="img"
        aria-label="Modern concrete, wood, and glass architectural building"
      >
        <defs>
          <clipPath id="hero-building-roof-clip">
            <polygon points="968,916 1278,768 1320,720 1177,744 1177,722 1649,486 1795,542 1894,520 1918,528 2079,452 2358,610 2332,628 2380,646 2688,720 2688,1512 968,1512" />
          </clipPath>
        </defs>
        <image
          href={heroBg}
          width="2688"
          height="1512"
          clipPath="url(#hero-building-roof-clip)"
        />
      </svg>

      {/* Layer 3+: Navbar and Foreground UI */}
      <FadeIn immediate delay={0} y={-16} as="header" className="nav">
        <Logo />
        <span className="nav__line" aria-hidden="true" />
        <nav className={`nav__links ${menuOpen ? "is-open" : ""}`} aria-label="Main">
          {links.map(([label, href], i) => (
            <a
              key={label}
              href={href}
              className={i === 0 ? "active" : ""}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>
        <span className="nav__line" aria-hidden="true" />
        <a href="#explore" className="pill pill--login">
          Login →
        </a>
        <button
          className="nav__toggle"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          Menu
        </button>
      </FadeIn>

      <FadeIn immediate delay={0.4} y={16} className="stat">
        <AvatarFaces />
        <div className="stat__text">
          <strong>10K+</strong>
          <span>Trusted Professionals</span>
        </div>
        <ArrowUpRight className="stat__arrow" size={16} aria-hidden="true" />
      </FadeIn>

      <FadeIn immediate delay={0.3} y={20} className="intro">
        <h1>
          Connecting people with the right <em>engineering</em> expertise.
        </h1>
        <p>
          Discover civil engineering professionals, explore their work and bring
          your projects to life.
        </p>
        <div className="intro__actions">
          <a href="#explore" className="pill pill--light">
            Explore Engineers →
          </a>
          <a href="#showcase" className="demo">
            <span>▶</span> Watch Demo
          </a>
        </div>
      </FadeIn>

      <FadeIn immediate delay={0.45} y={20} className="cards">
        <article className="gcard gcard--light">
          <div className="icon" aria-hidden="true">
            <Search size={19} strokeWidth={2.2} />
          </div>
          <div className="gcard__content">
            <h2>Looking for an Engineer?</h2>
            <p>Find skilled civil engineering professionals near you.</p>
            <a href="#explore">Explore Professionals →</a>
          </div>
          <img
            src={cardLookingImg}
            alt=""
            aria-hidden="true"
            className="gcard__img gcard__img--light"
          />
        </article>

        <article className="gcard gcard--dark">
          <div className="icon icon--dark" aria-hidden="true">
            <HardHat size={19} strokeWidth={2} />
          </div>
          <div className="gcard__content">
            <h2>Are you an Engineer?</h2>
            <p>Showcase your work, grow your network.</p>
            <a href="#projects">Join CIVIME →</a>
          </div>
          <img
            src={cardEngineerImg}
            alt=""
            aria-hidden="true"
            className="gcard__img gcard__img--dark"
          />
        </article>
      </FadeIn>

      <div className="hero-bottom">
        <div className="scroll">Scroll to explore</div>
        <div className="tagline">Building possibilities together</div>
      </div>
    </section>
  );
}
