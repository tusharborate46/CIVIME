import { CSSProperties, useMemo, useRef } from "react";
import { motion, MotionValue, useScroll, useTransform } from "framer-motion";

interface AnimatedTextProps {
  text: string;
  className?: string;
  style?: CSSProperties;
}

interface CharProps {
  char: string;
  progress: MotionValue<number>;
  range: [number, number];
}

function AnimatedChar({ char, progress, range }: CharProps) {
  const opacity = useTransform(progress, range, [0.2, 1]);

  return (
    <span className="anim-char">
      <span className="anim-char__ghost" aria-hidden="true">
        {char}
      </span>
      <motion.span className="anim-char__live" style={{ opacity }}>
        {char}
      </motion.span>
    </span>
  );
}

export function AnimatedText({ text, className, style }: AnimatedTextProps) {
  const paragraphRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: paragraphRef,
    offset: ["start 0.8", "end 0.2"],
  });

  const words = useMemo(() => {
    const rawWords = text.split(" ");
    const totalChars = text.length || 1;
    let cursor = 0;

    return rawWords.map((word, wordIdx) => {
      const chars = word.split("").map((char) => {
        const start = cursor / totalChars;
        const end = Math.min(1, (cursor + 1) / totalChars);
        cursor += 1;
        return { char, range: [start, end] as [number, number] };
      });
      // Advance cursor for trailing space between words
      if (wordIdx < rawWords.length - 1) {
        cursor += 1;
      }
      return chars;
    });
  }, [text]);

  return (
    <p ref={paragraphRef} className={className} style={style} aria-label={text}>
      {words.map((chars, wIdx) => (
        <span key={wIdx} className="anim-word" aria-hidden="true">
          {chars.map((item, cIdx) => (
            <AnimatedChar
              key={cIdx}
              char={item.char}
              progress={scrollYProgress}
              range={item.range}
            />
          ))}
          {wIdx < words.length - 1 ? "\u00A0" : ""}
        </span>
      ))}
    </p>
  );
}

