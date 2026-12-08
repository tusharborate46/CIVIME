import { ElementType, CSSProperties, ReactNode, useMemo } from "react";
import { motion } from "framer-motion";

interface FadeInProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  immediate?: boolean;
  className?: string;
  style?: CSSProperties;
  as?: ElementType;
}

export function FadeIn({
  children,
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  immediate = false,
  className,
  style,
  as = "div",
}: FadeInProps) {
  const MotionTag = useMemo(() => motion.create(as), [as]);

  const transition = {
    duration,
    delay,
    ease: [0.25, 0.1, 0.25, 1] as const,
  };

  if (immediate) {
    return (
      <MotionTag
        initial={{ opacity: 0, x, y }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={transition}
        className={className}
        style={style}
      >
        {children}
      </MotionTag>
    );
  }

  return (
    <MotionTag
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={transition}
      className={className}
      style={style}
    >
      {children}
    </MotionTag>
  );
}
