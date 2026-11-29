import { motion } from "motion/react";
import { useEffect, useId, useRef, useState } from "react";
import { roles } from "@/lib/data";

export function TextFlipper({
  words = roles,
  interval = 3000,
  animationDuration = 700,
}: {
  words?: string[];
  interval?: number;
  animationDuration?: number;
}) {
  const id = useId();
  const [index, setIndex] = useState(0);
  const [width, setWidth] = useState(100);
  const textRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (textRef.current) {
      setWidth(textRef.current.scrollWidth + 30);
    }
  }, [index]);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, interval);
    return () => clearInterval(timer);
  }, [words, interval]);

  const currentRole = words[index];

  return (
    <div className="text-sm lg:text-base text-muted-foreground flex items-center h-6">
      <motion.p
        key={currentRole}
        layout
        layoutId={`words-here-${id}`}
        animate={{ width }}
        transition={{ duration: animationDuration / 2000 }}
        className="relative inline-block whitespace-nowrap"
      >
        <motion.span
          ref={textRef}
          layoutId={`word-div-${currentRole}-${id}`}
          transition={{ duration: animationDuration / 1000, ease: "easeInOut" }}
          className="inline-block"
        >
          <motion.span className="inline-block">
            {currentRole.split("").map((letter, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, filter: "blur(10px)" }}
                animate={{ opacity: 1, filter: "blur(0px)" }}
                transition={{ delay: 0.02 * i }}
              >
                {letter === " " ? "\u00A0" : letter}
              </motion.span>
            ))}
          </motion.span>
        </motion.span>
      </motion.p>
    </div>
  );
}
