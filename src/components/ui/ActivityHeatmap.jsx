import React, { useRef, useState } from "react";
import { Flame } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

// GitHub-inspired heatmap styled after Corbel by Code and Chill
// https://codeandchill.store/templates/corbel
const DAY_LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const BACK = [0.22, 1, 0.36, 1];

export const ActivityHeatmap = ({
  activityHeatmap = [],
  maxDailyActivity = 0,
  activeDaysCount = 0
}) => {
  const reduce = useReducedMotion();
  const wrapRef = useRef(null);
  const [hovered, setHovered] = useState(null);

  const getLevel = (count) => {
    if (!count || count <= 0) return 0;
    const denom = Math.max(1, maxDailyActivity);
    return Math.max(1, Math.min(4, Math.ceil((count / denom) * 4)));
  };

  const showTooltip = (cell, el) => {
    const parent = wrapRef.current?.getBoundingClientRect();
    const box = el.getBoundingClientRect();
    if (!parent) return;
    setHovered({
      cell,
      x: Math.max(70, Math.min(parent.width - 70, box.left - parent.left + box.width / 2)),
      y: box.top - parent.top
    });
  };

  const totalActions = activityHeatmap.reduce(
    (sum, wk) => sum + wk.reduce((ws, c) => ws + (c.count || 0), 0),
    0
  );

  return (
    <div ref={wrapRef} className="cf-heatmap-wrap">
      <div className="cf-card-head">
        <div style={{ display: "flex", alignItems: "center", gap: "0.65rem", flexWrap: "wrap" }}>
          <h2 className="cf-card-title">
            <Flame size={15} color="#f97316" aria-hidden="true" />
            Coding Activity
          </h2>
          <span style={{ fontSize: "0.76rem", color: "var(--text-dim)" }}>
            {activeDaysCount} active day{activeDaysCount === 1 ? "" : "s"} &middot; {totalActions}{" "}
            {totalActions === 1 ? "activity" : "activities"} (12 wks)
          </span>
        </div>

        <div style={{ display: "inline-flex", alignItems: "center", gap: "4px", fontSize: "0.7rem", color: "var(--text-dim)" }} aria-hidden="true">
          <span>0</span>
          {[0, 1, 2, 3, 4].map((lvl) => (
            <i
              key={lvl}
              style={{
                width: "12px",
                height: "12px",
                borderRadius: "4px",
                background: `var(--cf-heat-${lvl})`,
                display: "inline-block"
              }}
            />
          ))}
          <span>{maxDailyActivity > 0 ? `${maxDailyActivity}+` : "Max"}</span>
        </div>
      </div>

      <div
        className="cf-heatmap-grid"
        role="img"
        aria-label={`Coding activity heatmap over the last 12 weeks showing ${activeDaysCount} active days`}
        onPointerLeave={() => setHovered(null)}
      >
        {DAY_LABELS.map((dayName, dayIdx) => (
          <React.Fragment key={dayName}>
            <span style={{ fontSize: "0.68rem", color: "var(--text-dim)" }}>
              {dayIdx % 2 === 0 ? dayName : ""}
            </span>
            {activityHeatmap.map((week, weekIdx) => {
              const cell = week[dayIdx];
              if (!cell) return <span key={`${weekIdx}-${dayIdx}`} />;
              const lvl = getLevel(cell.count);
              return (
                <motion.span
                  key={cell.dateKey}
                  tabIndex={0}
                  className="cf-heatmap-cell"
                  aria-label={`${cell.label}: ${cell.count} submissions and tests`}
                  style={{
                    background: `var(--cf-heat-${lvl})`,
                    opacity: cell.isFuture ? 0.3 : 1
                  }}
                  initial={reduce ? false : { scale: 0.45, opacity: 0 }}
                  animate={{ scale: 1, opacity: cell.isFuture ? 0.3 : 1 }}
                  transition={{
                    duration: 0.4,
                    ease: BACK,
                    delay: reduce ? 0 : Math.min(0.45, (weekIdx * 7 + dayIdx) * 0.005)
                  }}
                  onPointerEnter={(e) => showTooltip(cell, e.currentTarget)}
                  onFocus={(e) => showTooltip(cell, e.currentTarget)}
                  onBlur={() => setHovered(null)}
                />
              );
            })}
          </React.Fragment>
        ))}
      </div>

      <AnimatePresence>
        {hovered && (
          <motion.div
            className="cf-float-tip"
            style={{
              position: "absolute",
              left: hovered.x,
              top: Math.max(0, hovered.y - 52),
              transform: "translateX(-50%)",
              whiteSpace: "nowrap"
            }}
            initial={reduce ? false : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94 }}
            transition={{ duration: 0.16 }}
            aria-hidden="true"
          >
            <div style={{ fontWeight: 700, color: "#fff" }}>
              {hovered.cell.submissionsCount} sub{hovered.cell.submissionsCount === 1 ? "" : "s"}
              {hovered.cell.testsCount > 0 ? ` · ${hovered.cell.testsCount} test` : ""}
            </div>
            <div style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>{hovered.cell.label}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
