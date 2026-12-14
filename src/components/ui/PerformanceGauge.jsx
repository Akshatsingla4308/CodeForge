import React, { useEffect, useId, useState } from "react";
import { animate, motion, useMotionValue, useMotionValueEvent, useReducedMotion, useTransform } from "motion/react";

// Semicircle performance gauge with radial tick marks adapted from Corbel by Code and Chill
// https://codeandchill.store/templates/corbel
const TICKS = 31;
const GAUGE_ARC = "M30 125 A90 90 0 0 1 210 125";
const TICK_LINES = Array.from({ length: TICKS }, (_, i) => {
  const a = Math.PI - (i / (TICKS - 1)) * Math.PI;
  const r1 = 104;
  const r2 = i % 5 === 0 ? 113 : 109;
  return {
    x1: 120 + r1 * Math.cos(a),
    y1: 125 - r1 * Math.sin(a),
    x2: 120 + r2 * Math.cos(a),
    y2: 125 - r2 * Math.sin(a)
  };
});

export const PerformanceGauge = ({
  score = 0,
  unit = "%",
  caption = "of 100%",
  title = "",
  subtitle = "",
  ariaLabel
}) => {
  const gradId = useId().replace(/:/g, "");
  const reduce = useReducedMotion();
  const clamped = Math.max(0, Math.min(100, Number(score || 0)));
  const finalDisplayNum = Math.round(clamped);
  const finalLitTicks = clamped > 0.5 ? Math.round((clamped / 100) * (TICKS - 1)) : -1;

  const mv = useMotionValue(reduce ? clamped : 0);
  const [animLitTicks, setAnimLitTicks] = useState(() => finalLitTicks);
  const [animDisplayNum, setAnimDisplayNum] = useState(() => finalDisplayNum);

  useEffect(() => {
    if (reduce) {
      mv.set(clamped);
      return undefined;
    }
    const ctrl = animate(mv, clamped, {
      duration: 1.25,
      ease: [0.65, 0, 0.35, 1]
    });
    return () => ctrl.stop();
  }, [clamped, reduce, mv]);

  useMotionValueEvent(mv, "change", (x) => {
    setAnimDisplayNum(Math.round(x));
    const n = x > 0.5 ? Math.round((x / 100) * (TICKS - 1)) : -1;
    setAnimLitTicks((prev) => (prev === n ? prev : n));
  });

  const litTicks = reduce ? finalLitTicks : animLitTicks;
  const displayNum = reduce ? finalDisplayNum : animDisplayNum;

  const pathLen = useTransform(mv, (x) => x / 100);
  const kx = useTransform(mv, (x) => 120 + 90 * Math.cos(Math.PI - (x / 100) * Math.PI));
  const ky = useTransform(mv, (x) => 125 - 90 * Math.sin(Math.PI - (x / 100) * Math.PI));

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: "100%" }}>
      <div style={{ position: "relative", width: "100%", maxWidth: "272px", margin: "0 auto" }}>
        <svg
          viewBox="0 0 240 138"
          style={{ display: "block", width: "100%", height: "auto", overflow: "visible" }}
          role="img"
          aria-label={ariaLabel || `Performance gauge ${Math.round(clamped)}${unit}`}
        >
          <defs>
            <linearGradient id={`${gradId}-gauge`} x1="0" x2="1" y1="0" y2="0">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="52%" stopColor="#f97316" />
              <stop offset="100%" stopColor="#22c55e" />
            </linearGradient>
          </defs>
          <g>
            {TICK_LINES.map((t, i) => (
              <line
                key={i}
                x1={t.x1}
                y1={t.y1}
                x2={t.x2}
                y2={t.y2}
                stroke={i <= litTicks ? "#fb923c" : "#52525b"}
                strokeWidth="2"
                strokeLinecap="round"
                style={{
                  opacity: i <= litTicks ? 0.85 : 0.22,
                  transition: "opacity 0.22s"
                }}
              />
            ))}
          </g>
          <path
            d={GAUGE_ARC}
            fill="none"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="15"
            strokeLinecap="round"
          />
          <motion.path
            d={GAUGE_ARC}
            fill="none"
            stroke={`url(#${gradId}-gauge)`}
            strokeWidth="15"
            strokeLinecap="round"
            style={{ pathLength: pathLen }}
          />
          <motion.circle
            r="9"
            cx={kx}
            cy={ky}
            fill="#111113"
            stroke="#f97316"
            strokeWidth="3"
          />
          <motion.circle r="3.5" cx={kx} cy={ky} fill="#fff" />
        </svg>

        <div
          style={{
            position: "absolute",
            inset: "auto 0 0 0",
            display: "grid",
            justifyItems: "center",
            gap: "2px"
          }}
        >
          <div
            style={{
              fontSize: "1.9rem",
              fontWeight: 700,
              lineHeight: 1,
              letterSpacing: "-0.03em",
              color: "#fafafa"
            }}
          >
            {displayNum}
            <span style={{ fontSize: "1.1rem", color: "var(--orange-400)", marginLeft: "1px" }}>
              {unit}
            </span>
          </div>
          <small style={{ fontSize: "0.75rem", color: "var(--text-dim)" }}>{caption}</small>
        </div>
      </div>

      {(title || subtitle) && (
        <div style={{ marginTop: "1rem", textAlign: "center" }}>
          {title && (
            <div style={{ fontSize: "0.9rem", fontWeight: 700, color: "#fff" }}>{title}</div>
          )}
          {subtitle && (
            <p style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginTop: "0.25rem", lineHeight: 1.45 }}>
              {subtitle}
            </p>
          )}
        </div>
      )}
    </div>
  );
};
