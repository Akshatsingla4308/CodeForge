import React from "react";

export const LanguageLogo = ({ id, size = 24 }) => {
  const key = String(id || "").toLowerCase();

  if (key === "java") {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path
          d="M11.5 21.8c-2.2.6-1.3 1.9 1.6 2.2 3.8.4 7.8.2 10.6-.7"
          stroke="#5382A1"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M10.4 18.6c-1.7.5-1 1.5 1.3 1.8 3.2.4 7 .2 9.4-.6"
          stroke="#5382A1"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M16.3 5.2c1.4 2.1-1.6 3.5-1.4 5.5.2 1.4 1.6 2.1 1.1 3.7"
          stroke="#F89820"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
        <path
          d="M19.8 6.8c1 1.7-1.2 2.8-1 4.4.1 1.1 1.1 1.7.8 3"
          stroke="#F89820"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <path
          d="M10.5 15.2h10.2c1.2 0 2.2.9 2.2 2.1s-1 2.1-2.2 2.1h-1"
          stroke="#E4E4E7"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <path
          d="M9.5 25.5c3.4.9 9.2.9 12.6 0"
          stroke="#F89820"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (key === "python") {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path
          d="M15.9 5c-4.2 0-3.9 1.8-3.9 1.8l.01 1.9h4v.6h-5.6S7 9 7 13.3c0 4.3 2.4 4.1 2.4 4.1h1.4v-2s-.1-2.4 2.4-2.4h4.1s2.3.1 2.3-2.2V7.2S20 5 15.9 5Zm-2.2 1.3a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5Z"
          fill="#3776AB"
        />
        <path
          d="M16.1 27c4.2 0 3.9-1.8 3.9-1.8l-.01-1.9h-4v-.6h5.6S25 23 25 18.7c0-4.3-2.4-4.1-2.4-4.1h-1.4v2s.1 2.4-2.4 2.4h-4.1s-2.3-.1-2.3 2.2v3.6S12 27 16.1 27Zm2.2-1.3a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5Z"
          fill="#FFD43B"
        />
      </svg>
    );
  }

  if (key === "cpp") {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path
          d="M16 3.5L26.8 9.75v12.5L16 28.5 5.2 22.25V9.75L16 3.5Z"
          fill="#00599C"
          stroke="#659AD2"
          strokeWidth="1.2"
        />
        <path
          d="M15.6 12.1a4.8 4.8 0 1 0 0 7.8"
          stroke="#FFFFFF"
          strokeWidth="2.3"
          strokeLinecap="round"
        />
        <path
          d="M18.6 16h3.4M20.3 14.3v3.4M23.2 16h3.2M24.8 14.4v3.2"
          stroke="#FFFFFF"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (key === "c") {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path
          d="M16 3.5L26.8 9.75v12.5L16 28.5 5.2 22.25V9.75L16 3.5Z"
          fill="#283593"
          stroke="#7986CB"
          strokeWidth="1.2"
        />
        <path
          d="M19.8 11.7a5.6 5.6 0 1 0 0 8.6"
          stroke="#FFFFFF"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect x="4" y="4" width="24" height="24" rx="5" fill="#F7DF1E" />
      <path
        d="M14.5 14.5v6.8c0 1.7-.9 2.6-2.4 2.6-.9 0-1.6-.4-2.1-1"
        stroke="#09090B"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M22.8 15.6c-.4-.7-1.1-1.1-2.1-1.1-1.3 0-2.1.6-2.1 1.6 0 1 .7 1.4 2 1.8l.7.2c1.2.4 1.8.9 1.8 2.1 0 1.3-1 2.2-2.6 2.2-1.2 0-2.1-.4-2.7-1.2"
        stroke="#09090B"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
