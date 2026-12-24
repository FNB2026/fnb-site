import React from "react";

export function GooglePlayIcon({ size = 14, className = "" }) {
  return (
    <svg
      className={`google-play-icon${className ? ` ${className}` : ""}`}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M3 2.5v19L11.3 12 3 2.5Z" fill="#00D7FE" />
      <path d="M3 2.5 11.3 12l2.9-3.6L3 2.5Z" fill="#FFCE00" />
      <path d="m11.3 12 2.9-3.6L21 12l-6.8 3.6L11.3 12Z" fill="#00F076" />
      <path d="M3 21.5 11.3 12l2.9 3.6L3 21.5Z" fill="#FF3A44" />
    </svg>
  );
}
