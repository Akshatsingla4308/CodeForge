import React, { useEffect, useState } from "react";
import { animate, useMotionValue, useMotionValueEvent, useReducedMotion } from "motion/react";

// Count-up animation adapted from Corbel by Code and Chill
// https://codeandchill.store/templates/corbel
export const AnimatedCounter = ({
  value = 0,
  format = (n) => Math.round(n).toLocaleString("en-US"),
  duration = 0.95,
  delay = 0,
  className = ""
}) => {
  const reduce = useReducedMotion();
  const target = Number(value || 0);
  const mv = useMotionValue(reduce ? target : 0);
  const [animDisplay, setAnimDisplay] = useState(() => format(target));

  useMotionValueEvent(mv, "change", (latest) => {
    setAnimDisplay(format(latest));
  });

  useEffect(() => {
    if (reduce) {
      mv.set(target);
      return undefined;
    }
    const ctrl = animate(mv, target, {
      duration,
      delay,
      ease: [0.33, 1, 0.68, 1]
    });
    return () => ctrl.stop();
  }, [target, duration, delay, reduce, mv]);

  return <span className={className}>{reduce ? format(target) : animDisplay}</span>;
};
