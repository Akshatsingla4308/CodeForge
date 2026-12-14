import React, { useState } from "react";
import { PieChart } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { AnimatedCounter } from "./AnimatedCounter";

// Segmented interactive donut adapted from Corbel by Code and Chill
// https://codeandchill.store/templates/corbel
const COLOR_BY_DIFF = {
  Easy: "#22c55e",
  Medium: "#f97316",
  Hard: "#ef4444"
};

const GAP_PCT = 1.6;

export const DifficultyDonut = ({ difficultyBreakdown = [], solvedCount = 0 }) => {
  const reduce = useReducedMotion();
  const [focusIdx, setFocusIdx] = useState(-1);

  const totalCatalog = difficultyBreakdown.reduce((s, d) => s + (d.total || 0), 0);
  const basisTotal = solvedCount > 0 ? solvedCount : totalCatalog;

  const segments = difficultyBreakdown.reduce((accList, item) => {
    const prev = accList[accList.length - 1];
    const start = prev ? prev.start + prev.len : 0;
    const numerator = solvedCount > 0 ? item.solved : item.total;
    const len = basisTotal > 0 ? (numerator / basisTotal) * 100 : 0;
    return [...accList, { ...item, numerator, start, len }];
  }, []);

  const activeItem =
    focusIdx >= 0
      ? segments[focusIdx]
      : {
          difficulty: solvedCount > 0 ? "Total Solved" : "Catalog Pool",
          numerator: solvedCount > 0 ? solvedCount : totalCatalog,
          pct: solvedCount > 0 && totalCatalog > 0 ? Math.round((solvedCount / totalCatalog) * 100) : 0
        };

  return (
    <div>
      <div className="cf-card-head">
        <h2 className="cf-card-title">
          <PieChart size={17} color="#f97316" aria-hidden="true" />
          Difficulty Distribution
        </h2>
        <span style={{ fontSize: "0.76rem", color: "var(--text-dim)" }}>
          {solvedCount > 0 ? `${solvedCount} of ${totalCatalog} solved` : `${totalCatalog} published questions`}
        </span>
      </div>

      <div className="cf-donut-grid">
        <ul style={{ listStyle: "none", display: "grid", gap: "0.45rem", margin: 0, padding: 0 }}>
          {segments.map((seg, i) => {
            const isDimmed = focusIdx >= 0 && focusIdx !== i;
            const color = COLOR_BY_DIFF[seg.difficulty] || "#f97316";
            return (
              <li key={seg.difficulty}>
                <button
                  type="button"
                  aria-pressed={focusIdx === i}
                  onPointerEnter={() => setFocusIdx(i)}
                  onPointerLeave={() => setFocusIdx(-1)}
                  onFocus={() => setFocusIdx(i)}
                  onBlur={() => setFocusIdx(-1)}
                  onClick={() => setFocusIdx((prev) => (prev === i ? -1 : i))}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.6rem",
                    width: "100%",
                    padding: "0.48rem 0.65rem",
                    borderRadius: "10px",
                    background: focusIdx === i ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.025)",
                    border: "1px solid rgba(255,255,255,0.05)",
                    opacity: isDimmed ? 0.45 : 1,
                    transition: "opacity 0.2s, background-color 0.2s"
                  }}
                >
                  <span
                    style={{
                      width: "9px",
                      height: "9px",
                      borderRadius: "3px",
                      background: color,
                      flexShrink: 0
                    }}
                    aria-hidden="true"
                  />
                  <span style={{ flex: 1, textAlign: "left", fontSize: "0.84rem", color: "var(--text-main)", fontWeight: 600 }}>
                    {seg.difficulty}
                  </span>
                  <span style={{ fontSize: "0.82rem", fontWeight: 700, color: "#fff" }}>
                    {seg.solved}
                    <span style={{ color: "var(--text-dim)", fontWeight: 500 }}>/{seg.total}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        <div style={{ position: "relative", width: "152px", aspectRatio: "1", justifySelf: "center" }}>
          <svg
            viewBox="0 0 160 160"
            style={{ width: "100%", height: "100%", display: "block", overflow: "visible" }}
            role="img"
            aria-label="Difficulty breakdown donut chart"
          >
            <circle cx="80" cy="80" r="60" fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="18" />
            {segments.map((s, i) => {
              const segFraction = Math.max(0, s.len - (s.len > GAP_PCT ? GAP_PCT : 0)) / 100;
              if (segFraction <= 0) return null;
              return (
                <motion.circle
                  key={s.difficulty}
                  cx="80"
                  cy="80"
                  r="60"
                  fill="none"
                  strokeWidth="18"
                  strokeLinecap="round"
                  stroke={COLOR_BY_DIFF[s.difficulty] || "#f97316"}
                  style={{ cursor: "pointer", originX: "50%", originY: "50%" }}
                  onPointerEnter={() => setFocusIdx(i)}
                  onPointerLeave={() => setFocusIdx(-1)}
                  initial={reduce ? false : { pathLength: 0, rotate: -90 }}
                  animate={{
                    pathLength: segFraction,
                    rotate: -90 + (s.start + GAP_PCT / 2) * 3.6,
                    opacity: focusIdx < 0 || focusIdx === i ? 1 : 0.3,
                    scale: focusIdx === i ? 1.04 : 1
                  }}
                  transition={{
                    pathLength: { duration: 0.85, ease: [0.65, 0, 0.35, 1], delay: 0.1 + i * 0.1 },
                    default: { duration: 0.25 }
                  }}
                />
              );
            })}
          </svg>
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "grid",
              placeContent: "center",
              textAlign: "center",
              pointerEvents: "none"
            }}
          >
            <div style={{ fontSize: "1.4rem", fontWeight: 700, color: "#fafafa", lineHeight: 1.05 }}>
              <AnimatedCounter value={activeItem?.numerator ?? 0} duration={0.6} />
            </div>
            <small style={{ fontSize: "0.7rem", color: "var(--text-dim)", marginTop: "2px" }}>
              {focusIdx >= 0 ? `${activeItem?.difficulty} ${solvedCount > 0 ? "solved" : "total"}` : activeItem?.difficulty}
            </small>
          </div>
        </div>
      </div>
    </div>
  );
};
