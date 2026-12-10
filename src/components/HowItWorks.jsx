import ecohomelyIcon from "../assets/Eco.png";
import howItWorksTeamImg from "../assets/HowItworks.png";
import pattern2Svg from "../assets/Pattent2.svg";

const stepsData = [
  {
    number: "01",
    title: "Choose a Service",
    description: "Open the app and pick what your home needs.",
    highlighted: true,
  },
  {
    number: "02",
    title: "View Professionals",
    description: "Compare verified profiles, experience and reviews.",
  },
  {
    number: "03",
    title: "Chat or Call",
    description: "Talk directly in the app your number stays private.",
  },
  {
    number: "04",
    title: "Get it done & Rate",
    description: "The work gets done, and your rating helps the next family.",
  },
];

/* ------------------------------------------------------------------ */
/* Section frame (as in Figma, zoomed in):                             */
/* The page is a set of white tiles with 10px rounded corners,         */
/* separated by thin 6px gutters of very light grey (#FBFBFB).         */
/* Near each corner of the content tile the gutters turn soft green    */
/* and fade out, and a 7px circle sits where the gutters cross.        */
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
  const xEdge = x === "left" ? { left: -HALF } : { left: `calc(100% + ${HALF}px)` };
  const yEdge = y === "top" ? { top: -HALF } : { top: `calc(100% + ${HALF}px)` };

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
          ...(y === "top" ? { top: -HALF } : { top: `calc(100% + ${HALF}px - 40px)` }),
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

function SectionFrame({
  id,
  children,
  className = "",
  innerClassName = "px-5 py-10 sm:px-8 lg:px-14 lg:py-14",
}) {
  const tile = "rounded-[10px] bg-white";

  return (
    <section
      id={id}
      style={{ paddingTop: HALF, paddingBottom: HALF, columnGap: GUTTER }}
      className={`relative grid w-full grid-cols-[minmax(12px,1fr)_minmax(0,1192px)_minmax(12px,1fr)] overflow-x-clip bg-[#FBFBFB] ${className}`}
    >
      {/* left margin tile */}
      <div aria-hidden="true" className={tile} />

      {/* content tile */}
      <div className={`relative ${tile}`}>
        {/* Circles only at the start (top corners) of the section */}
        <CornerGlow x="left" y="top" />
        <CornerGlow x="right" y="top" />

        <div className={`relative z-[2] ${innerClassName}`}>{children}</div>
      </div>

      {/* right margin tile */}
      <div aria-hidden="true" className={tile} />
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Step card                                                           */
/* ------------------------------------------------------------------ */

function StepCard({ step, index }) {
  const { number, title, description, highlighted } = step;

  // Inner dividers. Mobile: line under every card but the last.
  // 2x2: line under the top row, line right of the left column.
  const dividers = [
    index < stepsData.length - 1 ? "border-b" : "",
    index >= 2 ? "sm:border-b-0" : "",
    index % 2 === 0 ? "sm:border-r" : "",
  ].join(" ");

  return (
    <article
      className={`group relative flex min-h-[170px] flex-col justify-between overflow-hidden border-[#E6E6E6] p-6 transition-colors duration-300 sm:h-[202px] ${dividers} ${
        highlighted ? "bg-[#036246] text-white" : "bg-white text-[#111827] hover:bg-[#F6FAF8]"
      }`}
    >
      {highlighted && (
        <img
          src={pattern2Svg}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      )}

      <div className="relative z-10 flex items-start justify-between gap-3">
        <h3 className="text-base font-medium leading-snug sm:text-lg">{title}</h3>
        <span
          className={`shrink-0 text-base font-bold sm:text-lg ${
            highlighted ? "text-white" : "text-[#036246]"
          }`}
        >
          {number}
        </span>
      </div>

      <p
        className={`relative z-10 mt-6 max-w-[240px] text-xs leading-relaxed sm:text-[13px] ${
          highlighted ? "text-white/85" : "text-[#6B7280]"
        }`}
      >
        {description}
      </p>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */

export default function HowItWorks() {
  return (
    <SectionFrame id="how-it-works">
            <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
              {/* Left: eyebrow, title, supporting copy and team photo */}
              <div className="flex max-w-full flex-col">
                <div className="inline-flex items-center gap-2">
                  <img
                    src={ecohomelyIcon}
                    alt=""
                    className="site-logo h-5 w-5 object-contain"
                    aria-hidden="true"
                  />
                  <span className="text-sm font-medium text-[#111827]">
                    How it Works
                  </span>
                </div>

                <h2 className="font-jakarta mt-4 max-w-full text-3xl font-bold leading-tight tracking-[-0.02em] text-[#111827] sm:text-4xl lg:w-[401px] lg:text-[44px] lg:leading-[48px]">
                  From search to done in four steps
                </h2>

                <div className="mt-6 flex max-w-full flex-col gap-6 lg:mt-10 lg:h-[317px] lg:w-[340px]">
                  <p className="max-w-[340px] text-xs leading-relaxed text-[#4B5563] sm:text-sm">
                    Our approach is simple, guided by strategy, and focused on
                    achieving results that truly matter.
                  </p>

                  <div className="min-h-0 flex-1 overflow-hidden rounded-[16px] bg-[#F3F4F6]">
                    <img
                      src={howItWorksTeamImg}
                      alt="The Ecohomely team"
                      className="h-[220px] w-full object-cover sm:h-[240px] lg:h-full"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>

              {/* Right: 2x2 steps grid in one bordered square */}
              <div className="w-full lg:w-[639px] lg:shrink">
                <div className="grid grid-cols-1 overflow-hidden rounded-[16px] border border-[#E6E6E6] bg-white sm:grid-cols-2">
                  {stepsData.map((step, index) => (
                    <StepCard key={step.number} step={step} index={index} />
                  ))}
                </div>
              </div>
            </div>
    </SectionFrame>
  );
}