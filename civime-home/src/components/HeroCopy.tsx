import { useState } from "react";
import { Link } from "react-router";
import { ArrowRight, Play } from "lucide-react";
import { FadeIn } from "./motion/FadeIn";
import { BuildingIcon, EngineerIcon, StarIcon } from "./Icons";
import { VideoDialog } from "./VideoDialog";

const stats = [
  { Icon: BuildingIcon, value: "500+", label: "Projects Completed" },
  { Icon: EngineerIcon, value: "200+", label: "Expert Engineers" },
  { Icon: StarIcon, value: "4.9/5", label: "Client Rating" },
];

export function HeroCopy() {
  const [videoOpen, setVideoOpen] = useState(false);

  return (
    <div className="copy">
      <FadeIn immediate delay={0.15} y={18} as="h1" className="copy__title">
        Build Better.
        <br />
        Build Smarter.
        <br />
        with <span className="accent">CIVIME.</span>
      </FadeIn>

      <FadeIn immediate delay={0.25} y={16} as="p" className="copy__lead">
        Discover expert engineers, premium projects and
        <br className="br-desktop" /> modern construction solutions — all in one place.
      </FadeIn>

      <FadeIn immediate delay={0.35} y={16} className="copy__ctas">
        <Link to="/projects" className="btn btn--primary copy__explore">
          Explore Projects <ArrowRight size={15} strokeWidth={2.3} />
        </Link>
        <button
          type="button"
          onClick={() => setVideoOpen(true)}
          className="watch border-0 bg-transparent p-0"
        >
          <span className="watch__icon">
            <Play size={15} fill="currentColor" />
          </span>
          Watch How It Works
        </button>
      </FadeIn>

      <FadeIn immediate delay={0.45} y={16} as="ul" className="stats">
        {stats.map(({ Icon, value, label }) => (
          <li key={label} className="stat">
            <span className="stat__icon">
              <Icon size={38} />
            </span>
            <span className="stat__text">
              <strong>{value}</strong>
              <small>{label}</small>
            </span>
          </li>
        ))}
      </FadeIn>
      

      {videoOpen && <VideoDialog onClose={() => setVideoOpen(false)} />}
    </div>
  );
}
