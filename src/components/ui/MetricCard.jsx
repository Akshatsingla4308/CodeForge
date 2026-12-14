import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { AnimatedCounter } from "./AnimatedCounter";

// KPI Tile adapted from Corbel by Code and Chill
// https://codeandchill.store/templates/corbel
const EXPO = [0.16, 1, 0.3, 1];

export function MiniBarsViz({ values = [0, 0, 0], accent = "#f97316" }) {
  const reduce = useReducedMotion();
  const max = Math.max(1, ...values);
  return (
    <span style={{ display: "flex", alignItems: "flex-end", gap: "3px", height: "32px" }} aria-hidden="true">
      {values.map((v, i) => {
        const ratio = Math.max(0.14, Math.min(1, v / max));
        return (
          <span
            key={i}
            style={{
              position: "relative",
              width: "8px",
              height: "100%",
              borderRadius: "3px",
              background: "#18181b",
              overflow: "hidden"
            }}
          >
            <motion.span
              style={{
                position: "absolute",
                inset: 0,
                borderRadius: "3px",
                background: i === values.length - 1 ? accent : "#3f3f46",
                transformOrigin: "bottom"
              }}
              initial={reduce ? false : { scaleY: 0 }}
              animate={{ scaleY: v === 0 ? 0.14 : ratio }}
              transition={{ duration: 0.55, ease: EXPO, delay: 0.1 + i * 0.05 }}
            />
          </span>
        );
      })}
    </span>
  );
}

export function MiniRingViz({ pct = 0, accent = "#22c55e" }) {
  const reduce = useReducedMotion();
  const safePct = Math.max(0, Math.min(100, pct));
  return (
    <span style={{ position: "relative", width: "38px", height: "38px", display: "inline-grid", placeItems: "center" }} aria-hidden="true">
      <svg viewBox="0 0 44 44" style={{ width: "38px", height: "38px", transform: "rotate(-90deg)" }}>
        <circle cx="22" cy="22" r="17" fill="none" stroke="#27272a" strokeWidth="4" />
        <motion.circle
          cx="22"
          cy="22"
          r="17"
          fill="none"
          stroke={accent}
          strokeWidth="4"
          strokeLinecap="round"
          initial={reduce ? false : { pathLength: 0 }}
          animate={{ pathLength: safePct / 100 }}
          transition={{ duration: 0.75, ease: [0.65, 0, 0.35, 1], delay: 0.12 }}
        />
      </svg>
      <span style={{ position: "absolute", fontSize: "9.5px", fontWeight: 600, color: "#fafafa" }}>
        {Math.round(safePct)}%
      </span>
    </span>
  );
}

export const MetricCard = ({
  index = 0,
  tone = "neutral",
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
      : tone === "orange"
      ? "#f97316"
      : "#a1a1aa";

  return (
    <motion.article
      className="cf-kpi-tile"
      initial={reduce ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: EXPO, delay: index * 0.04 }}
    >
      <div className="cf-kpi-top">
        <span className="cf-kpi-label">
          {Icon && <Icon size={14} color={accentColor} aria-hidden="true" />}
          {label}
        </span>
      </div>

      <div className="cf-kpi-main">
        <div>
          <div className="cf-kpi-value">
            <AnimatedCounter value={value} format={format} duration={0.7} delay={0.05 + index * 0.03} />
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
