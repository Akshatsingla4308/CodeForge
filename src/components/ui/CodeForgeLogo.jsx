import React from "react";

export const CodeForgeMark = ({ size = 26 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 28 28"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <rect width="28" height="28" rx="7" fill="#18181f" />
    <rect x="0.5" y="0.5" width="27" height="27" rx="6.5" stroke="rgba(255,255,255,0.12)" />
    <path
      d="M11.2 9.2L6.8 14L11.2 18.8"
      stroke="#f4f4f5"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M16.8 9.2L21.2 14L16.8 18.8"
      stroke="#f97316"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M15.1 7.8L12.9 20.2"
      stroke="#fb923c"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </svg>
);

export const CodeForgeLogo = ({ size = 26, showWordmark = true }) => (
  <span className="cf-brand">
    <CodeForgeMark size={size} />
    {showWordmark && (
      <span className="cf-brand-text">
        Code<span>Forge</span>
      </span>
    )}
  </span>
);
