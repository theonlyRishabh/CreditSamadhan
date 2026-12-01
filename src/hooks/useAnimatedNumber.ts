import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

/**
 * Tweens a number with an ease-out-expo curve. Falls back to the final value
 * instantly when the user prefers reduced motion.
 */
export function useAnimatedNumber(value: number, duration = 650): number {
  const reduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(() => (reduceMotion ? value : 0));
  const currentRef = useRef(reduceMotion ? value : 0);
  const frameRef = useRef<number>();

  useEffect(() => {
    if (reduceMotion) {
      currentRef.current = value;
      setDisplay(value);
      return;
    }

    const from = currentRef.current;
    if (Math.abs(value - from) < 0.005) {
      currentRef.current = value;
      setDisplay(value);
      return;
    }

    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const next = from + (value - from) * eased;
      currentRef.current = next;
      setDisplay(next);
      if (progress < 1) {
        frameRef.current = requestAnimationFrame(tick);
      } else {
        currentRef.current = value;
        setDisplay(value);
      }
    };

    frameRef.current = requestAnimationFrame(tick);
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, [value, duration, reduceMotion]);

  return display;
}
