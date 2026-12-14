import React from "react";
import { motion, useReducedMotion } from "motion/react";

const EXPO = [0.16, 1, 0.3, 1];

export const ProgressBar = ({
  percent = 0,
  color = "linear-gradient(90deg, var(--orange-500), #ff9f43)",
  height = 7,
  delay = 0
}) => {
  const reduce = useReducedMotion();
  const safePct = Math.max(0, Math.min(100, Number(percent || 0)));

  return (
    <div className="progress-track" style={{ height: `${height}px` }}>
      <motion.div
        className="progress-fill"
        style={{
          background: color,
          width: "100%",
          transformOrigin: "left center"
        }}
        initial={reduce ? false : { scaleX: 0 }}
        animate={{ scaleX: safePct / 100 }}
        transition={{ duration: 0.75, ease: EXPO, delay }}
      />
    </div>
  );
};
