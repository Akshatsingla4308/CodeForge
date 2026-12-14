import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { AnimatedCounter } from "./AnimatedCounter";

// KPI Tile with mini visualizations adapted from Corbel by Code and Chill
// https://codeandchill.store/templates/corbel
const EXPO = [0.16, 1, 0.3, 1];

export function MiniBarsViz({ values = [0, 0, 0], accent = "#22c55e" }) {
  const reduce = useReducedMotion();
  const max = Math.max(1, ...values);
  return (
    <span style={{ display: "flex", alignItems: "flex-end", gap: "4px", height: "38px" }} aria-hidden="true">
      {values.map((v, i) => {
        const ratio = Math.max(0.14, Math.min(1, v / max));
        return (
          <span
            key={i}
            style={{
              position: "relative",
              width: "10px",
              height: "100%",
              borderRadius: "4px",
              background: "rgba(255,255,255,0.06)",
              overflow: "hidden"
            }}
          >
            <motion.span
              style={{
                position: "absolute",
                inset: 0,
                borderRadius: "4px",
                background: i === values.length - 1 ? accent : "rgba(255,255,255,0.22)",
                transformOrigin: "bottom"
              }}
              initial={reduce ? false : { scaleY: 0 }}
              animate={{ scaleY: v === 0 ? 0.12 : ratio }}
              transition={{ duration: 0.75, ease: EXPO, delay: 0.15 + i * 0.08 }}
            />
          </span>
        );
      })}
    </span>
  );
}

export function MiniRingViz({ pct = 0, accent = "#38bdf8" }) {
  const reduce = useReducedMotion();
  const safePct = Math.max(0, Math.min(100, pct));
  return (
    <span style={{ position: "relative", width: "44px", height: "44px", display: "inline-grid", placeItems: "center" }} aria-hidden="true">
      <svg viewBox="0 0 44 44" style={{ width: "44px", height: "44px", transform: "rotate(-90deg)" }}>
        <circle cx="22" cy="22" r="17" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="4.5" />
        <motion.circle
          cx="22"
          cy="22"
          r="17"
          fill="none"
          stroke={accent}
          strokeWidth="4.5"
          strokeLinecap="round"
          initial={reduce ? false : { pathLength: 0 }}
          animate={{ pathLength: safePct / 100 }}
          transition={{ duration: 1, ease: [0.65, 0, 0.35, 1], delay: 0.2 }}
        />
      </svg>
      <span style={{ position: "absolute", fontSize: "10px", fontWeight: 700, color: "#fff" }}>
        {Math.round(safePct)}%
      </span>
    </span>
  );
}

export const MetricCard = ({
  index = 0,
  tone = "orange",
  icon: Icon,
  label,
  value = 0,
  format = (n) => Math.round(n).toLocaleString("en-US"),
  subtitle = "",
  actionLabel = "",
  actionTo = "",
  visualization = null
}) => {
  const reduce = useReducedMotion();
  const accentColor =
    tone === "emerald"
      ? "#22c55e"
      : tone === "sky"
      ? "#38bdf8"
      : tone === "violet"
      ? "#a855f7"
      : "#ff6a00";

  return (
    <motion.article
      className={`cf-kpi-tile tone-${tone}`}
      initial={reduce ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: EXPO, delay: 0.06 + index * 0.06 }}
      whileHover={reduce ? undefined : { y: -3, transition: { duration: 0.28, ease: EXPO } }}
    >
      <div className="cf-kpi-top">
        <span className="cf-kpi-label">
          {Icon && (
            <span
              style={{
                width: "26px",
                height: "26px",
                borderRadius: "8px",
                display: "inline-grid",
                placeItems: "center",
                background: "rgba(255, 255, 255, 0.06)",
                color: accentColor
              }}
            >
              <Icon size={14} aria-hidden="true" />
            </span>
          )}
          {label}
        </span>
      </div>

      <div className="cf-kpi-main">
        <div>
          <div className="cf-kpi-value">
            <AnimatedCounter value={value} format={format} duration={0.9} delay={0.12 + index * 0.05} />
          </div>
          {subtitle && <div className="cf-kpi-sub">{subtitle}</div>}
        </div>
        {visualization}
      </div>

      {actionLabel && actionTo && (
        <Link to={actionTo} className="cf-kpi-footer">
          <span>{actionLabel}</span>
          <ArrowRight size={13} aria-hidden="true" />
        </Link>
      )}
    </motion.article>
  );
};
