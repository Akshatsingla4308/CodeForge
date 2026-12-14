import React, { useMemo, useRef, useState } from "react";
import { BarChart3 } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { AnimatedTabs } from "./AnimatedTabs";

// Interactive bar chart with hatched tracks & travelling highlight lens adapted from Corbel by Code and Chill
// https://codeandchill.store/templates/corbel
const EXPO = [0.16, 1, 0.3, 1];

export const CodingActivityChart = ({ dailyActivity = [], weeklyActivity = [] }) => {
  const reduce = useReducedMotion();
  const [granularity, setGranularity] = useState("daily");
  const data = granularity === "daily" ? dailyActivity : weeklyActivity;

  const [pinnedIdx, setPinnedIdx] = useState(() => Math.max(0, data.length - 1));
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const btnRefs = useRef([]);

  const safeActiveIdx = useMemo(() => {
    const idx = hoveredIdx !== null ? hoveredIdx : pinnedIdx;
    return Math.max(0, Math.min(data.length - 1, idx));
  }, [hoveredIdx, pinnedIdx, data.length]);

  const totalSubmissionsInRange = data.reduce((s, d) => s + (d.total || 0), 0);
  const maxVal = Math.max(4, ...data.map((d) => d.total || 0));
  const step = Math.ceil(maxVal / 4);
  const axisTop = step * 4;
  const avg = data.length > 0 ? totalSubmissionsInRange / data.length : 0;

  const activePoint = data[safeActiveIdx] || { label: "-", rangeLabel: "-", total: 0, accepted: 0 };

  const handleBarKeyDown = (i) => (e) => {
    const next =
      e.key === "ArrowRight"
        ? i + 1
        : e.key === "ArrowLeft"
        ? i - 1
        : e.key === "Home"
        ? 0
        : e.key === "End"
        ? data.length - 1
        : -1;
    if (next < 0 || next >= data.length) return;
    e.preventDefault();
    setPinnedIdx(next);
    setHoveredIdx(next);
    btnRefs.current[next]?.focus();
  };

  return (
    <div>
      <div className="cf-card-head">
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", flexWrap: "wrap" }}>
          <h2 className="cf-card-title">
            <BarChart3 size={17} color="#f97316" aria-hidden="true" />
            Coding Activity
          </h2>
          <span style={{ fontSize: "0.78rem", color: "var(--text-dim)" }}>
            {totalSubmissionsInRange} submission{totalSubmissionsInRange === 1 ? "" : "s"}{" "}
            {granularity === "daily" ? "last 14 days" : "last 8 weeks"}
          </span>
          {totalSubmissionsInRange > 0 && (
            <span className="cf-bars-avg-badge" style={{ position: "static" }}>
              avg {avg.toFixed(1)}/{granularity === "daily" ? "day" : "wk"}
            </span>
          )}
        </div>

        <AnimatedTabs
          small
          label="Activity granularity"
          items={[
            { id: "daily", label: "Daily (14d)" },
            { id: "weekly", label: "Weekly (8w)" }
          ]}
          value={granularity}
          onChange={(val) => {
            setGranularity(val);
            setHoveredIdx(null);
            setPinnedIdx(val === "daily" ? Math.max(0, dailyActivity.length - 1) : Math.max(0, weeklyActivity.length - 1));
          }}
        />
      </div>

      {data.length > 0 ? (
        <div className="cf-bars-stage">
          {/* Y-axis grid lines */}
          <div className="cf-bars-grid-lines" aria-hidden="true">
            {[0, 1, 2, 3, 4].map((row) => (
              <div key={row} className="cf-bars-grid-row">
                <i />
                <span>{Math.round(axisTop * (1 - row / 4))}</span>
              </div>
            ))}
          </div>

          {/* Average line */}
          {totalSubmissionsInRange > 0 && (
            <motion.div
              className="cf-bars-avg-line"
              initial={false}
              animate={{ top: `${(1 - Math.min(1, avg / axisTop)) * 100 * 0.87}%` }}
              transition={{ duration: 0.6, ease: EXPO }}
              aria-hidden="true"
            />
          )}

          {/* Bars */}
          <div
            className="cf-bars-cols"
            role="group"
            aria-label="Submissions bar chart"
            style={{ gridTemplateColumns: `repeat(${data.length}, minmax(0, 1fr))` }}
            onPointerLeave={() => setHoveredIdx(null)}
          >
            {data.map((pt, i) => {
              const isSelected = i === safeActiveIdx;
              const fillPct = axisTop > 0 ? Math.min(100, (pt.total / axisTop) * 100) : 0;
              return (
                <button
                  key={pt.key}
                  ref={(el) => {
                    btnRefs.current[i] = el;
                  }}
                  type="button"
                  tabIndex={i === safeActiveIdx ? 0 : -1}
                  aria-label={`${pt.rangeLabel || pt.label}: ${pt.total} submissions, ${pt.accepted} accepted`}
                  className="cf-bar-col-btn"
                  onPointerEnter={() => setHoveredIdx(i)}
                  onFocus={() => setHoveredIdx(i)}
                  onBlur={() => setHoveredIdx(null)}
                  onClick={() => {
                    setPinnedIdx(i);
                    setHoveredIdx(i);
                  }}
                  onKeyDown={handleBarKeyDown(i)}
                >
                  <span className="cf-bar-track">
                    <motion.span
                      className={isSelected ? "cf-bar-lens" : "cf-bar-hatch"}
                      style={{ top: "auto", height: "100%", transformOrigin: "bottom" }}
                      initial={reduce ? false : { scaleY: 0 }}
                      animate={{ scaleY: pt.total > 0 ? Math.max(0.08, fillPct / 100) : 0.04 }}
                      transition={{ duration: 0.55, ease: EXPO, delay: i * 0.025 }}
                    />
                  </span>
                  <span className={`cf-bar-xlabel ${isSelected ? "is-active" : ""}`}>
                    {pt.shortLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      ) : null}

      {/* Interactive readout footer */}
      <div
        style={{
          marginTop: "0.75rem",
          paddingTop: "0.65rem",
          borderTop: "1px dashed rgba(255,255,255,0.08)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "0.5rem",
          fontSize: "0.78rem",
          color: "var(--text-muted)"
        }}
      >
        <span>
          Selected: <strong style={{ color: "#fff" }}>{activePoint.rangeLabel || activePoint.label}</strong>
        </span>
        <span style={{ display: "inline-flex", gap: "0.85rem" }}>
          <span>Total: <strong style={{ color: "#fff" }}>{activePoint.total}</strong></span>
          <span style={{ color: "#4ade80" }}>Accepted: <strong>{activePoint.accepted}</strong></span>
        </span>
      </div>
    </div>
  );
};
