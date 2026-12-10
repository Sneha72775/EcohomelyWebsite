import painterImg from "../assets/paiting.png";
import cleaningImg from "../assets/cleaner.png";
import acRepairImg from "../assets/accleaning.png";
import carpenterImg from "../assets/carpenter.png";
import ecohomelyIcon from "../assets/Eco.png";
import handPhoneImg from "../assets/hand.png";
import qrCodeImg from "../assets/QrScan.png";
import HeroPatternOverlay from "./HeroPatternOverlay.jsx";

const serviceCards = [
  {
    src: painterImg,
    alt: "Painter rolling terracotta paint onto a wall",
    tilt: "-rotate-3 translate-y-1 z-10",
  },
  {
    src: cleaningImg,
    alt: "Woman wiping a wooden living room table",
    tilt: "rotate-2 -translate-y-2 z-20",
  },
  {
    src: acRepairImg,
    alt: "Technician servicing an indoor wall air conditioner",
    tilt: "-rotate-2 translate-y-1.5 z-30",
  },
  {
    src: carpenterImg,
    alt: "Carpenter working with wood and tools at a workbench",
    tilt: "rotate-3 -translate-y-1 z-40",
  },
];

function ArrowIcon({ className = "h-4 w-4" }) {
  return (
    <svg
      className={`shrink-0 ${className}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
    </svg>
  );
}

function AppStoreIcon({ className = "h-5 w-5" }) {
  return (
    <svg
      className={`shrink-0 ${className}`}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.05.62-2.71 1.4-.58.68-1.1 1.79-.96 2.84 1.04.08 2.07-.52 2.71-1.3" />
    </svg>
  );
}

function GooglePlayIcon({ className = "h-5 w-5" }) {
  return (
    <svg
      className={`shrink-0 ${className}`}
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        fill="#4285F4"
        d="M3.61 1.814 13.793 12 3.61 22.186a1.97 1.97 0 0 1-.61-1.436V3.25c0-.55.23-1.05.61-1.436z"
      />
      <path
        fill="#34A853"
        d="m14.854 13.058 2.927 2.927-11.66 6.647 8.733-9.574z"
      />
      <path
        fill="#FBBC05"
        d="M18.889 12l-2.898 1.652-3.17-3.17 3.17-3.17 2.898 1.652c.83.473.83 2.563 0 3.036z"
      />
      <path
        fill="#EA4335"
        d="m6.121 1.565 11.66 6.647-2.927 2.927-8.733-9.574z"
      />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Section frame (same as How it Works):                               */
/* white tiles with 10px rounded corners, 6px light-grey gutters,      */
/* 7px circles at the top corners only (start of the component).      */
/* Content tile: 1367px wide,                                          */
/* at least 636px tall on large screens.                               */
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

function HeroFrame({ children, innerClassName = "" }) {
  const tile = "rounded-[10px] bg-white";

  return (
    <div
      style={{ paddingTop: HALF, paddingBottom: HALF, columnGap: GUTTER }}
      className="relative grid w-full grid-cols-[minmax(12px,1fr)_minmax(0,1339px)_minmax(12px,1fr)] overflow-x-clip bg-[#FBFBFB]"
    >
      {/* left margin tile */}
      <div aria-hidden="true" className={tile} />

      {/* content tile */}
      <div className={`relative ${tile}`}>
        {/* Circles only at the start (top corners) of the Hero */}
        <CornerGlow x="left" y="top" />
        <CornerGlow x="right" y="top" />

        <div className={`relative z-[2] ${innerClassName}`}>{children}</div>
      </div>

      {/* right margin tile */}
      <div aria-hidden="true" className={tile} />
    </div>
  );
}

export default function Hero({
  onDownloadClick,
  onExploreClick,
  appStoreUrl = "#app-store",
  playStoreUrl = "#google-play",
  qrCodeElement,
}) {
  const handleAction = (callback) => (event) => {
    if (!callback) return;
    event.preventDefault();
    callback(event);
  };

  const headline =
    "font-jakarta whitespace-nowrap text-[28px] font-extrabold uppercase leading-[1.05] tracking-[-0.03em] text-white sm:text-[42px] md:text-[50px] lg:text-[50px] xl:text-[68px] 2xl:text-[78px]";

  return (
    <section aria-labelledby="hero-heading" className="w-full">
      <h1 id="hero-heading" className="sr-only">
        Ecohomely — your needs, your choice
      </h1>

      <HeroFrame innerClassName="px-3 py-4 sm:px-5 sm:py-5 lg:flex lg:h-[508px] lg:items-stretch lg:px-6 lg:py-6">
        <div className="grid w-full grid-cols-1 items-stretch gap-5 lg:h-full lg:grid-cols-12 lg:gap-4">
          {/* Left: main green hero banner */}
          <div className="relative flex min-h-[460px] flex-col justify-between overflow-hidden rounded-[24px] bg-gradient-to-br from-[#0c6832] via-[#15803d] to-[#1aa34a] p-5 text-white sm:p-8 lg:col-span-8 lg:min-h-0 lg:rounded-[28px] lg:p-10 xl:col-span-9 xl:px-[42px]">
            <HeroPatternOverlay />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-32 -left-28 h-80 w-80 rounded-full bg-white/10 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -bottom-32 h-96 w-96 rounded-full bg-[#064e26]/40 blur-2xl"
            />

            {/* Headline */}
            <div className="relative z-10 flex flex-col gap-2.5 sm:gap-3.5">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 sm:flex-nowrap sm:gap-x-6 xl:gap-x-7">
                <span className={headline}>YOUR NEEDS</span>

                <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
                  <span className="text-2xl font-bold leading-none text-white sm:text-3xl lg:text-4xl xl:text-[42px]">
                    30+
                  </span>
                  <div className="flex flex-col gap-0.5 text-[11px] leading-snug text-white/95 sm:text-xs xl:text-[13px]">
                    <span className="font-medium whitespace-nowrap">
                      Services in one app
                    </span>
                    <a
                      href="#services"
                      onClick={handleAction(onExploreClick)}
                      className="w-fit cursor-pointer text-white/85 underline underline-offset-2 transition-colors hover:text-white"
                    >
                      Explore all
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 pl-4 sm:gap-4 sm:pl-12 md:pl-16 lg:pl-20 xl:pl-28">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white shadow-sm sm:h-12 sm:w-12 xl:h-14 xl:w-14">
                  <img
                    src={ecohomelyIcon}
                    alt="Ecohomely"
                    className="site-logo object-contain"
                  />
                </span>
                <span className={headline}>YOUR CHOICE</span>
              </div>
            </div>

            {/* Supporting copy, CTA and tilted service photos */}
            <div className="relative z-10 mt-8 grid grid-cols-1 items-end gap-6 md:grid-cols-12 lg:mt-10">
              <div className="md:col-span-4">
                <p className="max-w-[280px] text-sm leading-snug text-white/95 sm:text-base">
                  <span
                    aria-hidden="true"
                    className="mr-1.5 font-bold tracking-tight text-white/80"
                  >
                    //
                  </span>
                  Find trusted local professionals, compare them, and connect
                  directly in the app.
                </p>

                <a
                  href="#download-app"
                  onClick={handleAction(onDownloadClick)}
                  className="font-jakarta mt-4 inline-flex h-[51px] w-[184px] cursor-pointer items-center justify-between gap-1 whitespace-nowrap rounded-[32px] border-2 border-[#FFFFFF1A] bg-[linear-gradient(180deg,#FDD835_0%,#FBC02D_100%)] pt-[12px] pr-[12px] pb-[12px] pl-[24px] text-[16px] font-semibold leading-none text-[#111827] opacity-100 shadow-sm transition hover:brightness-105"
                >
                  <span>Download App</span>
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#111827] text-white">
                    <ArrowIcon className="h-3 w-3" />
                  </span>
                </a>
              </div>

              <div className="flex items-center justify-end md:col-span-8">
                {serviceCards.map((card, index) => (
                  <div
                    key={card.alt}
                    className={`relative h-[116px] w-1/4 overflow-hidden rounded-2xl border-[3px] border-white/90 bg-white shadow-lg transition-transform duration-300 hover:z-50 hover:-translate-y-1.5 hover:rotate-0 sm:h-[142px] lg:h-[158px] xl:h-[176px] ${
                      index === 0 ? "" : "-ml-3 sm:-ml-4"
                    } ${card.tilt}`}
                  >
                    <img
                      src={card.src}
                      alt={card.alt}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: yellow download-the-app card */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-[24px] bg-gradient-to-b from-[#FDE047] via-[#FACC15] to-[#F59E0B] px-3 pt-5 pb-0 text-center text-[#111827] shadow-sm sm:px-4 sm:pt-6 lg:col-span-4 lg:rounded-[28px] xl:col-span-3">
            <h2 className="relative z-20 mb-2 text-center text-lg font-bold leading-snug text-[#111827] sm:text-xl">
              Download the App
            </h2>

            {/* Self-sizing phone wrapper so overlay percentages track the actual image bounds */}
            <div className="relative mx-auto mt-auto w-full max-w-[360px] lg:max-w-[250px] xl:max-w-[256px]">
              <img
                src={handPhoneImg}
                alt="Hand holding mobile phone"
                className="pointer-events-none block h-auto w-full select-none drop-shadow-[0_14px_26px_rgba(120,53,15,0.25)]"
              />

              {/* Screen-locked overlay positioned relative to hand.png */}
              <div className="absolute top-[10%] left-[44.7%] z-10 flex w-[47%] -translate-x-1/2 flex-col items-center">
                <p className="w-full text-center text-[10px] font-bold leading-tight text-[#111827] sm:text-[10.5px] lg:text-[10px]">
                  Download the App Now!
                </p>
                <p className="mt-0.5 mb-1 w-full text-center text-[7px] leading-[1.2] text-[#374151]">
                  Scan the QR code with your phone camera free to download.
                </p>

                {/* Customer App Badge */}
                <span className="font-jakarta mb-1 inline-block rounded bg-[#FACC15] px-2.5 py-0.5 text-center text-[13.5px] font-semibold leading-none text-[#111827]">
                  Customer App
                </span>

                {/* QR Scanner Container */}
                <div className="mb-1.5 aspect-square w-[90%] max-w-[146px] overflow-hidden rounded-[12px] bg-white p-1 [&_img]:h-full [&_img]:w-full [&_svg]:h-full [&_svg]:w-full">
                  {qrCodeElement ?? (
                    <img
                      src={qrCodeImg}
                      alt="Ecohomely app download QR code"
                      className="h-full w-full object-contain"
                    />
                  )}
                </div>

                {/* App Store & Google Play Buttons */}
                <div className="flex w-[92%] max-w-[146px] flex-col gap-1.5">
                  <a
                    href={appStoreUrl}
                    aria-label="Download on the App Store"
                    className="flex h-[41px] w-full items-center gap-2 rounded-[7.71px] border-[0.58px] border-white/20 bg-[#090D16] px-2.5 text-left text-white transition-colors hover:bg-[#181E2C]"
                  >
                    <AppStoreIcon className="h-5 w-5" />
                    <span className="leading-none">
                      <span className="block text-[8px] text-gray-300">
                        Download on the
                      </span>
                      <span className="mt-0.5 block text-[12.5px] font-semibold tracking-tight">
                        App Store
                      </span>
                    </span>
                  </a>

                  <a
                    href={playStoreUrl}
                    aria-label="Get it on Google Play"
                    className="flex h-[39px] w-full items-center gap-2 rounded-[7.71px] border-[0.58px] border-white/20 bg-[#090D16] px-2.5 text-left text-white transition-colors hover:bg-[#181E2C]"
                  >
                    <GooglePlayIcon className="h-5 w-5" />
                    <span className="leading-none">
                      <span className="block text-[8px] uppercase text-gray-300">
                        GET IT ON
                      </span>
                      <span className="mt-0.5 block text-[12.5px] font-semibold tracking-tight">
                        Google Play
                      </span>
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </HeroFrame>
    </section>
  );
}