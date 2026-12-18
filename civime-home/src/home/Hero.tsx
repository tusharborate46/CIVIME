import { useEffect, useState } from "react";
import { HeroSearch } from "./HeroSearch";
import { HeroCopy } from "../components/HeroCopy";
import { HeroVisual } from "../components/HeroVisual";
import { ScaleBox } from "../components/ScaleBox";

/** Design canvas size, taken from the reference UI. */
const W = 1195;
const H = 672;

function useIsDesktop() {
  const query = "(min-width: 900px)";
  const [match, setMatch] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setMatch(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return match;
}

function CornerDecor() {
  return (
    <svg className="layer" width={W} height={H} viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
      <circle cx="125" cy="800" r="268" fill="rgba(255,255,255,0.5)" stroke="rgba(0,0,0,0.05)" />
      <circle cx="125" cy="800" r="185" fill="#1e433b" />
    </svg>
  );
}

export function Hero() {
  const desktop = useIsDesktop();

  return (
    <section
      className={desktop ? "hero page--desktop" : "hero page--mobile"}
      aria-label="CIVIME marketplace"
    >
      {desktop ? (
        <ScaleBox width={W} height={H} className="canvas-wrap">
          <div className="canvas">
            <CornerDecor />
            <HeroCopy />
            <HeroVisual />
          </div>
        </ScaleBox>
      ) : (
        <div className="m-hero">
          <HeroCopy />
          <ScaleBox width={675} height={600} offsetX={520} offsetY={72} className="m-visual">
            <div className="canvas canvas--visual-only">
              <HeroVisual />
            </div>
          </ScaleBox>
        </div>
      )}
      <HeroSearch />
    </section>
  );
}
