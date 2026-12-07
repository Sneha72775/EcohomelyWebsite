import painterImg from "../assets/IMG5.png";
import cleaningImg from "../assets/IMG3.png";
import acRepairImg from "../assets/IMG6.png";
import carpenterImg from "../assets/IMG4.png";
import ecohomelyIcon from "../assets/Eco.png";
import qrCode from "../assets/QrScan.png";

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

function PatternOverlay() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.16]"
      aria-hidden="true"
    >
      <defs>
        <pattern
          id="hero-diagonal-grid"
          width="56"
          height="56"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(35)"
        >
          <path
            d="M0 0H56M0 0V56"
            fill="none"
            stroke="#ffffff"
            strokeWidth="1"
            strokeDasharray="3 7"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#hero-diagonal-grid)" />
    </svg>
  );
}

function AppStoreIcon({ className = "h-4 w-4" }) {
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

function GooglePlayIcon({ className = "h-4 w-4" }) {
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
    <section
      aria-labelledby="hero-heading"
      className="w-full pt-6 md:pt-10"
    >
      <h1 id="hero-heading" className="sr-only">
        Ecohomely — your needs, your choice
      </h1>

      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12 lg:gap-6">
          {/* Left: main green hero banner */}
          <div className="relative flex min-h-[460px] flex-col justify-between overflow-hidden rounded-[24px] bg-gradient-to-br from-[#0c6832] via-[#15803d] to-[#1aa34a] p-5 text-white sm:p-8 lg:col-span-8 lg:min-h-[500px] lg:rounded-[28px] lg:p-10 xl:col-span-9 xl:px-[42px]">
            <PatternOverlay />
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
                    className="h-[20px] w-auto object-contain sm:h-[26px] xl:h-[30px]"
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
          <div className="relative flex flex-col overflow-hidden rounded-[24px] bg-gradient-to-b from-[#FDE047] via-[#FACC15] to-[#F59E0B] p-5 text-center text-[#111827] shadow-sm sm:p-6 lg:col-span-4 lg:rounded-[28px] xl:col-span-3">
            <h2 className="mb-3 text-center text-xl font-bold text-[#111827] sm:text-2xl">
              Download the App
            </h2>

            <div className="flex flex-1 items-center justify-center">
              <div className="mx-auto w-full max-w-[230px] rounded-[28px] border-[4px] border-[#111827] bg-[#FEF9C3] p-3.5 shadow-xl">
                <div className="mx-auto mb-2 flex h-4 w-16 items-center justify-end rounded-full bg-[#111827] px-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#2e364f]" />
                </div>

                <p className="text-center text-sm font-bold leading-tight text-[#111827]">
                  Download the App Now!
                </p>
                <p className="mt-1 mb-2.5 text-center text-[10px] leading-tight text-[#374151]">
                  Scan the QR code with your phone camera free to download.
                </p>

                <p className="mx-auto mb-2.5 w-fit rounded-md bg-[#FACC15] px-3 py-1 text-center text-xs font-bold text-[#111827]">
                  Customer App
                </p>

                <div className="mx-auto mb-3 h-[96px] w-[96px] [&_img]:h-full [&_img]:w-full [&_svg]:h-full [&_svg]:w-full">
                  {qrCodeElement ?? (
                    <img
                      src={qrCode}
                      alt="Ecohomely app download QR code"
                      className="h-full w-full object-contain"
                    />
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <a
                    href={appStoreUrl}
                    aria-label="Download on the App Store"
                    className="flex w-full items-center gap-2 rounded-lg bg-[#090D16] px-3 py-1.5 text-left text-white transition-colors hover:bg-[#181E2C]"
                  >
                    <AppStoreIcon className="h-4 w-4" />
                    <span className="leading-none">
                      <span className="block text-[7px] text-gray-300">
                        Download on the
                      </span>
                      <span className="block text-[11px] font-semibold tracking-tight">
                        App Store
                      </span>
                    </span>
                  </a>

                  <a
                    href={playStoreUrl}
                    aria-label="Get it on Google Play"
                    className="flex w-full items-center gap-2 rounded-lg bg-[#090D16] px-3 py-1.5 text-left text-white transition-colors hover:bg-[#181E2C]"
                  >
                    <GooglePlayIcon className="h-4 w-4" />
                    <span className="leading-none">
                      <span className="block text-[7px] uppercase text-gray-300">
                        GET IT ON
                      </span>
                      <span className="block text-[11px] font-semibold tracking-tight">
                        Google Play
                      </span>
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
