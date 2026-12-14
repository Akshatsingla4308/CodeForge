import React from "react";
import { motion, useReducedMotion } from "motion/react";

// Entrance & surface elevation adapted from Corbel by Code and Chill
// https://codeandchill.store/templates/corbel
const EXPO = [0.16, 1, 0.3, 1];

export const GlassCard = ({
  children,
  className = "",
  delayIndex = 0,
  interactive = false,
  as = "section",
  ariaLabel,
  style
}) => {
  const reduce = useReducedMotion();
  const Component = as === "div" ? motion.div : motion.section;

  return (
    <Component
      aria-label={ariaLabel}
      className={`cf-glass ${interactive ? "cf-glass-interactive" : ""} ${className}`.trim()}
      style={style}
      initial={reduce ? false : { opacity: 0, y: 18, scale: 0.99 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.65, ease: EXPO, delay: Math.min(delayIndex, 8) * 0.06 }}
    >
      {children}
    </Component>
  );
};
