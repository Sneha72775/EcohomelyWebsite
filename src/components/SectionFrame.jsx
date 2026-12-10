import { useEffect, useRef } from "react";

/* ------------------------------------------------------------------ */
/* Shared page-section frame (same treatment as the home page):        */
/* white tiles with 10px rounded corners, 6px light-grey gutters and   */
/* 7px connector circles where the gutters cross at the top corners    */
/* of the 1192px content tile.                                         */
/* ------------------------------------------------------------------ */

const GUTTER = 6; // px between tiles
const HALF = GUTTER / 2;

/* 7 x 7 circle where two gutters cross */
function CornerCircle({ style }) {
  return (
    <span
      aria-hidden="true"
      style={style}
      className="pointer-events-none absolute z-[3] box-border h-[7px] w-[7px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white bg-[#E8F0EE] shadow-[0_0_0_1.5px_#C8DCD6,0_0_4px_2px_rgba(200,220,214,0.45)]"
    />
  );
}

/* Green glow inside the gutters around one corner of the content tile.
   x: "left" | "right", y: "top" | "bottom" */
function CornerGlow({ x, y }) {
  const xEdge =
    x === "left" ? { left: -HALF } : { left: `calc(100% + ${HALF}px)` };
  const yEdge =
    y === "top" ? { top: -HALF } : { top: `calc(100% + ${HALF}px)` };

  return (
    <>
      {/* horizontal glow along the gutter, centered on the corner */}
      <span
        aria-hidden="true"
        style={{ ...xEdge, ...yEdge, height: GUTTER, width: 120 }}
        className="pointer-events-none absolute z-[1] -translate-x-1/2 -translate-y-1/2 bg-[linear-gradient(to_right,transparent,#F1F5F4_30%,#E4EEEB_50%,#F1F5F4_70%,transparent)]"
      />
      {/* vertical glow along the side gutter, fading away from the corner */}
      <span
        aria-hidden="true"
        style={{
          ...xEdge,
          width: GUTTER,
          height: 40,
          ...(y === "top"
            ? { top: -HALF }
            : { top: `calc(100% + ${HALF}px - 40px)` }),
        }}
        className={`pointer-events-none absolute z-[1] -translate-x-1/2 ${
          y === "top"
            ? "bg-gradient-to-b from-[#DCE8E4] to-transparent"
            : "bg-gradient-to-t from-[#DCE8E4] to-transparent"
        }`}
      />
      <CornerCircle style={{ ...xEdge, ...yEdge }} />
    </>
  );
}

export default function SectionFrame({
  children,
  className = "",
  innerClassName = "bg-white",
  reveal = true,
  maxWidth = 1192,
  hero = false,
}) {
  const contentRef = useRef(null);
  const tile = "rounded-[10px] bg-white";
  const width = hero ? 1339 : maxWidth;

  useEffect(() => {
    const element = contentRef.current;
    if (!element) return undefined;

    element.classList.remove("reveal", "is-visible");

    if (!reveal) return undefined;

    const reduceMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduceMotion) return undefined;

    // Sections already in view on first paint stay visible immediately.
    if (element.getBoundingClientRect().top < window.innerHeight * 0.94) {
      return undefined;
    }

    element.classList.add("reveal");

    if (typeof IntersectionObserver === "undefined") {
      element.classList.add("is-visible");
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          element.classList.add("is-visible");
          observer.disconnect();
        }
      },
      { threshold: 0.06, rootMargin: "0px 0px -48px 0px" },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [reveal]);

  return (
    <div
      style={{
        paddingTop: HALF,
        paddingBottom: HALF,
        columnGap: GUTTER,
        gridTemplateColumns: `minmax(12px, 1fr) minmax(0, ${width}px) minmax(12px, 1fr)`,
      }}
      className={`relative grid w-full overflow-x-clip bg-[#FBFBFB] ${className}`}
    >
      {/* left margin tile */}
      <div aria-hidden="true" className={tile} />

      {/* content tile */}
      <div className={`relative ${tile}`}>
        {/* Circles only at the start (top corners) of the section */}
        <CornerGlow x="left" y="top" />
        <CornerGlow x="right" y="top" />

        <div
          ref={contentRef}
          className={`relative z-[2] overflow-clip rounded-[10px] ${
            hero ? "lg:h-[508px] [&>section]:h-full" : ""
          } ${innerClassName}`}
        >
          {children}
        </div>
      </div>

      {/* right margin tile */}
      <div aria-hidden="true" className={tile} />
    </div>
  );
}
