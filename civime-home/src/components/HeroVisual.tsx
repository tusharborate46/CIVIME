import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { FadeIn } from "./motion/FadeIn";
import { BuildingIcon, EngineerIcon } from "./Icons";
import heroLaptopDesk from "../assets/hero-laptop-desk.jpg";

/*
 * Everything here is positioned in the design's own pixel space
 * (1195 × 672), so it lines up with the hero layout.
 */

export function HeroVisual() {
  return (
    <div className="visual">
      <FadeIn immediate delay={0.2} y={24} className="layer">
        <img
          src={heroLaptopDesk}
          alt="CIVIME platform displayed on a laptop on a desk"
          className="hero-photo"
        />
      </FadeIn>

      <FadeIn immediate delay={0.55} x={-14} y={0} className="fcard fcard--projects">
        <Link to="/projects">
          <span className="fcard__icon">
            <BuildingIcon size={26} />
          </span>
          <span className="fcard__label">
            Premium
            <br />
            Projects
          </span>
          <ArrowRight size={13} strokeWidth={2.2} className="fcard__arrow" />
        </Link>
      </FadeIn>

      <FadeIn immediate delay={0.7} x={14} y={0} className="fcard fcard--engineers">
        <Link to="/engineers">
          <span className="fcard__icon">
            <EngineerIcon size={28} />
          </span>
          <span className="fcard__label">
            Find Expert
            <br />
            Engineers
          </span>
          <span className="fcard__arrow fcard__arrow--circle">
            <ArrowRight size={11} strokeWidth={2.2} />
          </span>
        </Link>
      </FadeIn>
    </div>
  );
}
