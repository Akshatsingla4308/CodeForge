import React from "react";

export const SkeletonLoader = ({ rows = 3, height = "84px" }) => {
  return (
    <div className="skeleton-stack" aria-busy="true" aria-label="Loading content">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="skeleton-card" style={{ height }} />
      ))}
    </div>
  );
};
