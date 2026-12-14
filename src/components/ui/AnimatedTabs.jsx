import React, { useId } from "react";
import { motion, useReducedMotion } from "motion/react";

// Segmented pill control adapted from Corbel by Code and Chill
// https://codeandchill.store/templates/corbel
const EXPO = [0.16, 1, 0.3, 1];

export const AnimatedTabs = ({
  items = [],
  value,
  onChange,
  label = "Filter options",
  small = false,
  tabs = false
}) => {
  const layoutGroup = useId();
  const reduce = useReducedMotion();
  const activeIdx = Math.max(
    0,
    items.findIndex((it) => it.id === value)
  );

  const handleKeyDown = (e) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const nextIdx = (activeIdx + (e.key === "ArrowRight" ? 1 : items.length - 1)) % items.length;
    const nextItem = items[nextIdx];
    if (!nextItem) return;
    onChange(nextItem.id);
    const btn = e.currentTarget.querySelectorAll("button")[nextIdx];
    btn?.focus();
  };

  return (
    <div
      role={tabs ? "tablist" : "group"}
      aria-label={label}
      onKeyDown={handleKeyDown}
      className="cf-seg"
    >
      {items.map((item) => {
        const isSelected = item.id === value;
        return (
          <button
            key={item.id}
            type="button"
            role={tabs ? "tab" : undefined}
            aria-selected={tabs ? isSelected : undefined}
            aria-pressed={tabs ? undefined : isSelected}
            tabIndex={tabs && !isSelected ? -1 : 0}
            onClick={() => onChange(item.id)}
            className={`cf-seg-btn ${small ? "is-sm" : ""} ${isSelected ? "is-active" : ""}`}
          >
            {isSelected && (
              <motion.span
                layoutId={`cf-seg-pill-${layoutGroup}`}
                className="cf-seg-thumb-inner"
                style={{ position: "absolute", inset: 0, zIndex: -1 }}
                transition={reduce ? { duration: 0 } : { duration: 0.42, ease: EXPO }}
              />
            )}
            <span>{item.label}</span>
            {item.count !== undefined && (
              <span
                style={{
                  fontSize: "0.7rem",
                  padding: "0 6px",
                  borderRadius: "999px",
                  background: isSelected ? "rgba(255, 255, 255, 0.16)" : "rgba(255, 255, 255, 0.08)",
                  color: isSelected ? "#fff" : "var(--text-dim)"
                }}
              >
                {item.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
};
