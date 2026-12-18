import { ReactNode, useLayoutEffect, useRef, useState } from "react";

interface ScaleBoxProps {
  /** Design width/height in px. The children are laid out at this size. */
  width: number;
  height: number;
  /** Optional crop: the part of the design (x, y) shown at the top-left. */
  offsetX?: number;
  offsetY?: number;
  className?: string;
  children: ReactNode;
}

/**
 * Lays children out on a fixed-size design canvas and scales it to the
 * width of its container, so positions match the design pixel for pixel.
 */

export function ScaleBox({
  width,
  height,
  offsetX = 0,
  offsetY = 0,
  className,
  children,
}: ScaleBoxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [k, setK] = useState(1);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    let rafId = 0;
    const update = () => {
      const next = el.clientWidth / width;
      setK((prev) => (Math.abs(prev - next) < 1e-4 ? prev : next));
    };
    update();
    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    });
    ro.observe(el);
    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [width]);

  return (
    <div
      ref={ref}
      className={className}
      style={{ position: "relative", height: height * k, overflow: "hidden" }}
    >
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: width + offsetX,
          height: height + offsetY,
          transform: `scale(${k}) translate(${-offsetX}px, ${-offsetY}px)`,
          transformOrigin: "0 0",
        }}
      >
        {children}
      </div>
    </div>
  );
}
