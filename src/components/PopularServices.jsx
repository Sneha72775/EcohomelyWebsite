import ecohomelyIcon from "../assets/Eco.png";
import electricianImg from "../assets/IMG1.png";
import plumberImg from "../assets/IMG2.png";
import acRepairImg from "../assets/IMG6.png";
import cleaningImg from "../assets/IMG3.png";
import carpenterImg from "../assets/IMG4.png";
import painterImg from "../assets/IMG5.png";
import applianceRepairImg from "../assets/IMG.png";
import greenCardBgSvg from "../assets/Pattent1.svg"; // <-- Update with your actual SVG filename in assets

const services = [
  {
    id: "electrician",
    title: "Electrician",
    description: "Wiring, fans, switches & MCB repairs",
    image: electricianImg,
    alt: "Electrician repairing a ceiling fan motor",
    popular: true,
  },
  {
    id: "plumber",
    title: "Plumber",
    description: "Leaks, fittings, blockages & bathroom care",
    image: plumberImg,
    alt: "Plumber fixing pipes under a sink",
    popular: true,
  },
  {
    id: "ac-repair",
    title: "AC Repair",
    description: "Service, gas refill, install & uninstall",
    image: acRepairImg,
    alt: "Technician servicing a wall air conditioner",
    popular: false,
  },
  {
    id: "cleaning",
    title: "Cleaning",
    description: "Deep home cleaning & kitchen care",
    image: cleaningImg,
    alt: "Cleaner wiping a table in a living room",
    popular: true,
  },
  {
    id: "carpenter",
    title: "Carpenter",
    description: "Furniture repair, doors & fittings",
    image: carpenterImg,
    alt: "Carpenter working with wood tools",
    popular: false,
  },
  {
    id: "painter",
    title: "Painter",
    description: "Interior & exterior home painting",
    image: painterImg,
    alt: "Painter rolling paint onto a wall",
    popular: true,
  },
  {
    id: "appliance-repair",
    title: "Appliance Repair",
    description: "Fridge, washing machine, TV & more",
    image: applianceRepairImg,
    alt: "Technician repairing a home appliance",
    popular: false,
  },
];

function ArrowBadge() {
  return (
    <span
      aria-hidden="true"
      className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#111827] text-white"
    >
      <svg
        viewBox="0 0 24 24"
        className="h-3 w-3"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </span>
  );
}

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

export default function PopularServices({
  onServiceClick,
  onViewAllClick,
  onExploreAllClick,
}) {
  const handleAction = (callback, payload) => (event) => {
    if (!callback) return;
    event.preventDefault();
    callback(payload);
  };

  return (
    <SectionFrame
      id="services"
      innerClassName="px-5 py-10 sm:px-8 lg:min-h-[940px] lg:px-14 lg:py-14"
    >
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-3 inline-flex items-center gap-2">
              <img
                src={ecohomelyIcon}
                alt=""
                aria-hidden="true"
                className="site-logo object-contain"
              />
              <span className="text-sm font-medium text-[#111827]">
                Popular Services
              </span>
            </div>

            <h2 className="font-['Plus_Jakarta_Sans'] font-bold text-3xl sm:text-4xl lg:text-[44px] leading-tight lg:leading-[48px] tracking-tight text-[#111827] max-w-[380px]">
              Everything your home needs
            </h2>
          </div>

          <div className="flex flex-col items-start md:items-start gap-3 max-w-[300px]">
            <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed">
              The services Visakhapatnam asks for most and 30+ more waiting in
              the app.
            </p>

            <button
              type="button"
              onClick={handleAction(onViewAllClick, "all")}
              className="bg-gradient-to-b from-[#FDD835] to-[#FBC02D] hover:brightness-95 text-[#111827] font-semibold text-xs sm:text-sm px-4 py-2.5 rounded-full inline-flex items-center gap-2 shadow-sm transition-all cursor-pointer"
            >
              <span>View All Services</span>
              <ArrowBadge />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((service) => (
            <article
              key={service.id}
              className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-[16px] p-3.5 flex flex-col justify-between hover:shadow-md transition-shadow"
            >
              <div>
                <div className="w-full h-[145px] rounded-[12px] overflow-hidden mb-3.5 bg-gray-100">
                  <img
                    src={service.image}
                    alt={service.alt}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold text-base text-[#111827]">
                    {service.title}
                  </h3>
                  {service.popular && (
                    <span className="bg-[#FEF3C7] text-[#92400E] text-[10px] font-semibold px-2 py-0.5 rounded-full">
                      Popular
                    </span>
                  )}
                </div>

                <p className="font-['Plus_Jakarta_Sans'] text-[18px] font-normal leading-[19px] tracking-[0] text-[#4A4E5A] mb-4">
                  {service.description}
                </p>
              </div>

              <button
                type="button"
                onClick={handleAction(onServiceClick, service)}
                className="font-['Plus_Jakarta_Sans'] inline-flex h-[20px] w-[100px] items-center justify-between whitespace-nowrap text-[14px] font-semibold leading-[1.4] tracking-[0] text-[#036246] opacity-100 transition-opacity hover:opacity-80 cursor-pointer"
              >
                <span>Open in app</span>
                <span aria-hidden="true" className="leading-none">
                  →
                </span>
              </button>
            </article>
          ))}

          {/* 30+ Green Card with SVG Background from Assets */}
          <article className="group bg-[#045A3C] rounded-[16px] p-6 flex flex-col items-center justify-center text-center text-white relative overflow-hidden shadow-[0px_6px_20px_-8px_rgba(0,0,0,0.14)] transition-all duration-500 ease-out hover:-translate-y-0.5">
            <img
              src={greenCardBgSvg}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />

            <div className="relative z-10 flex flex-col items-center">
              <p className="font-['Plus_Jakarta_Sans'] font-extrabold text-4xl sm:text-5xl leading-none text-[#F7CA18] mb-2">
                30+
              </p>
              <h3 className="font-semibold text-base sm:text-lg leading-snug mb-2">
                Services in one App
              </h3>
              <p className="text-xs text-white/85 leading-relaxed max-w-[210px] mb-5">
                Tutors, drivers, beauty, smart home, water delivery &amp; more.
              </p>

              <button
                type="button"
                onClick={handleAction(onExploreAllClick, "all")}
                className="bg-gradient-to-b from-[#FDD835] to-[#FBC02D] hover:brightness-95 text-[#111827] font-semibold text-xs sm:text-sm px-4 py-2.5 rounded-full inline-flex items-center gap-2 shadow-sm transition-all cursor-pointer"
              >
                <span>Explore All</span>
                <ArrowBadge />
              </button>
            </div>
          </article>
        </div>
    </SectionFrame>
  );
}