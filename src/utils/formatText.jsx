import React from "react";

const inlineCodeStyle = {
  fontFamily: "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
  fontSize: "0.86em",
  padding: "0.06rem 0.34rem",
  borderRadius: "4px",
  background: "rgba(255, 255, 255, 0.06)",
  border: "1px solid rgba(255, 255, 255, 0.09)",
  color: "#fafafa"
};

/**
 * Safely renders inline backtick code segments (e.g. `ArrayList<Integer>`)
 * without dangerouslySetInnerHTML.
 */
export const FormattedInlineText = ({ text }) => {
  if (typeof text !== "string" || !text.includes("`")) {
    return text || null;
  }

  const parts = text.split(/(`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.length >= 2 && part.startsWith("`") && part.endsWith("`")) {
      return (
        <code key={idx} style={inlineCodeStyle}>
          {part.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
};
