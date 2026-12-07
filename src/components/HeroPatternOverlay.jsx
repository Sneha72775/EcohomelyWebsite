import { useId } from "react";

export default function HeroPatternOverlay({ className = "" }) {
  const rawId = useId();
  const patternId = `hero-white-check-${rawId.replace(/:/g, "")}`;
  const maskId = `hero-white-check-mask-${rawId.replace(/:/g, "")}`;

  return (
    <svg
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      aria-hidden="true"
    >
      <defs>
        <pattern
          id={patternId}
          width="52"
          height="52"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(-28) skewX(24)"
        >
          <path
            d="M0 0H52M0 0V52"
            fill="none"
            stroke="#ffffff"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
        </pattern>
        <linearGradient id={maskId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="white" stopOpacity="0.12" />
          <stop offset="45%" stopColor="white" stopOpacity="0.24" />
          <stop offset="100%" stopColor="white" stopOpacity="0.42" />
        </linearGradient>
        <mask id={`${maskId}-alpha`}>
          <rect width="100%" height="100%" fill={`url(#${maskId})`} />
        </mask>
      </defs>
      <rect
        width="100%"
        height="100%"
        fill={`url(#${patternId})`}
        mask={`url(#${maskId}-alpha)`}
      />
    </svg>
  );
}
