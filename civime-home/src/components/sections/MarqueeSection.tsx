import { useRef } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useScroll,
  useTransform,
} from "framer-motion";
import { ChevronLeft, ChevronRight, MoveHorizontal } from "lucide-react";
import { marqueeRow1, marqueeRow2, MarqueeTile } from "../../data/civimeData";
import { BlueprintArt } from "../EngineeringVisuals";

function TileCard({ item }: { item: MarqueeTile }) {
  return (
    <article className="marquee-tile" style={{ backgroundColor: item.bg }}>
      <div className="marquee-tile__art">
        <BlueprintArt motif={item.motif} accent={item.accent} />
      </div>
      <div className="marquee-tile__meta">
        <span className="marquee-tile__tag" style={{ color: item.accent }}>
          {item.discipline}
        </span>
        <div className="marquee-tile__bottom">
          <h3>{item.title}</h3>
          <span>{item.metric}</span>
        </div>
      </div>
    </article>
  );
}

const STEP_PX = 432;
const DRAG_LIMIT = 2160;

export function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Scroll-driven opposing offsets buffered by 4x tile sets so no blank gap ever shows
  const scrollX1 = useTransform(scrollYProgress, [0, 1], [-3024, -2160]);
  const scrollX2 = useTransform(scrollYProgress, [0, 1], [-2160, -3024]);

  // Manual drag / button slide offsets layered cleanly on top of scroll animation
  const manualX1 = useMotionValue(0);
  const manualX2 = useMotionValue(0);

  const nudgeRows = (direction: -1 | 1) => {
    const next1 = Math.max(-DRAG_LIMIT, Math.min(DRAG_LIMIT, manualX1.get() + direction * STEP_PX));
    const next2 = Math.max(-DRAG_LIMIT, Math.min(DRAG_LIMIT, manualX2.get() - direction * STEP_PX));
    animate(manualX1, next1, { type: "spring", stiffness: 260, damping: 28 });
    animate(manualX2, next2, { type: "spring", stiffness: 260, damping: 28 });
  };

  const row1Items = [...marqueeRow1, ...marqueeRow1, ...marqueeRow1, ...marqueeRow1];
  const row2Items = [...marqueeRow2, ...marqueeRow2, ...marqueeRow2, ...marqueeRow2];

  return (
    <section
      ref={sectionRef}
      id="showcase"
      className="marquee-section"
      aria-label="Engineering disciplines showcase"
    >
      <div className="marquee-controls">
        <span className="marquee-controls__hint">
          <MoveHorizontal size={15} aria-hidden="true" />
          <span>Scroll, drag, or slide manually</span>
        </span>
        <div className="marquee-controls__btns">
          <button
            type="button"
            className="marquee-nav-btn"
            aria-label="Slide showcase backward"
            onClick={() => nudgeRows(1)}
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            className="marquee-nav-btn"
            aria-label="Slide showcase forward"
            onClick={() => nudgeRows(-1)}
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      <motion.div className="marquee-track" style={{ x: scrollX1, willChange: "transform" }}>
        <motion.div
          className="marquee-row"
          style={{ x: manualX1, willChange: "transform" }}
          drag="x"
          dragConstraints={{ left: -DRAG_LIMIT, right: DRAG_LIMIT }}
          dragElastic={0.08}
          whileDrag={{ cursor: "grabbing" }}
        >
          {row1Items.map((item, idx) => (
            <TileCard key={`${item.id}-${idx}`} item={item} />
          ))}
        </motion.div>
      </motion.div>

      <motion.div className="marquee-track" style={{ x: scrollX2, willChange: "transform" }}>
        <motion.div
          className="marquee-row"
          style={{ x: manualX2, willChange: "transform" }}
          drag="x"
          dragConstraints={{ left: -DRAG_LIMIT, right: DRAG_LIMIT }}
          dragElastic={0.08}
          whileDrag={{ cursor: "grabbing" }}
        >
          {row2Items.map((item, idx) => (
            <TileCard key={`${item.id}-${idx}`} item={item} />
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
