const ribbonSteps = Array.from({ length: 22 }, (_, index) => index / 21);

function lerp(a, b, t) {
  return a + (b - a) * t;
}

export default function GreenSpiralOverlay({ className = "" }) {
  return (
    <svg
      className={`pointer-events-none absolute inset-0 h-full w-full opacity-[0.14] ${className}`}
      viewBox="0 0 320 202"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      aria-hidden="true"
    >
      <g stroke="#FFFFFF" strokeWidth="0.75" strokeLinecap="round">
        {ribbonSteps.map((t) => {
          const x0 = lerp(112, 178, t);
          const y0 = lerp(-12, -12, t);
          const cx1 = lerp(8, 92, t);
          const cy1 = lerp(38, 48, t);
          const cx2 = lerp(18, 220, t);
          const cy2 = lerp(108, 72, t);
          const xm = lerp(142, 122, t);
          const ym = lerp(98, 112, t);
          const cx3 = lerp(175, 112, t);
          const cy3 = lerp(128, 146, t);
          const cx4 = lerp(235, 212, t);
          const cy4 = lerp(165, 184, t);
          const x1 = lerp(328, 316, t);
          const y1 = lerp(204, 214, t);

          return (
            <path
              key={t}
              d={`M ${x0.toFixed(1)} ${y0.toFixed(1)} C ${cx1.toFixed(1)} ${cy1.toFixed(1)}, ${cx2.toFixed(1)} ${cy2.toFixed(1)}, ${xm.toFixed(1)} ${ym.toFixed(1)} C ${cx3.toFixed(1)} ${cy3.toFixed(1)}, ${cx4.toFixed(1)} ${cy4.toFixed(1)}, ${x1.toFixed(1)} ${y1.toFixed(1)}`}
            />
          );
        })}
      </g>
    </svg>
  );
}
