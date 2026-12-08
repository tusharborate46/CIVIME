import { Compass, HardHat, Layers, Ruler } from "lucide-react";
import { FadeIn } from "../motion/FadeIn";
import { AnimatedText } from "../motion/AnimatedText";
import { ContactButton } from "../CivimeButtons";

export function AboutSection() {
  return (
    <section id="about" className="about-section">
      {/* Four floating corner civil-engineering visual badges */}
      <FadeIn
        delay={0.1}
        x={-80}
        y={0}
        duration={0.9}
        className="about-corner about-corner--tl"
      >
        <div className="corner-orb corner-orb--lime" aria-hidden="true">
          <Compass size={34} strokeWidth={1.7} />
          <span>SURVEY GRID</span>
        </div>
      </FadeIn>

      <FadeIn
        delay={0.25}
        x={-80}
        y={0}
        duration={0.9}
        className="about-corner about-corner--bl"
      >
        <div className="corner-orb corner-orb--cream" aria-hidden="true">
          <Ruler size={32} strokeWidth={1.7} />
          <span>LOAD SPEC</span>
        </div>
      </FadeIn>

      <FadeIn
        delay={0.15}
        x={80}
        y={0}
        duration={0.9}
        className="about-corner about-corner--tr"
      >
        <div className="corner-orb corner-orb--orange" aria-hidden="true">
          <HardHat size={34} strokeWidth={1.7} />
          <span>SITE QA/QC</span>
        </div>
      </FadeIn>

      <FadeIn
        delay={0.3}
        x={80}
        y={0}
        duration={0.9}
        className="about-corner about-corner--br"
      >
        <div className="corner-orb corner-orb--sage" aria-hidden="true">
          <Layers size={34} strokeWidth={1.7} />
          <span>GEOTECH</span>
        </div>
      </FadeIn>

      <div className="about-content">
        <FadeIn delay={0} y={40}>
          <h2 className="about-heading hero-heading">About CIVIME</h2>
        </FadeIn>

        <AnimatedText
          className="about-paragraph"
          text="With verified specialists across structural design, geotechnical testing, surveying, and site supervision, CIVIME helps project owners find trusted civil engineering talent and deliver lasting infrastructure together."
        />

        <div className="about-cta">
          <ContactButton href="#explore" label="Find an Engineer" />
        </div>
      </div>
    </section>
  );
}
