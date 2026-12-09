import { useState } from "react";
import ecohomelyIcon from "../assets/Eco.png";
import customerQrImg from "../assets/customerapp.jpg";
import partnerQrImg from "../assets/partnerapp.png";
import splashScreenImg from "../assets/your.png";
import homeScreenImg from "../assets/cta.png";
import maskGroupImg from "../assets/maskgroup.svg";

/* ------------------------------------------------------------------ */
/* Store icons                                                         */
/* ------------------------------------------------------------------ */

function AppleIcon({ className = "h-5 w-5" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`shrink-0 ${className}`}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M16.37 1.43c0 1.14-.49 2.2-1.27 3.01-.79.82-2.09 1.45-3.15 1.36-.14-1.1.43-2.26 1.2-3.05.86-.9 2.25-1.55 3.22-1.32Zm3.98 15.4c-.55 1.27-.82 1.84-1.53 2.96-.99 1.56-2.39 3.5-4.12 3.51-1.54.02-1.94-1-4.03-.99-2.09.01-2.53 1.01-4.07.99-1.73-.02-3.05-1.77-4.04-3.33C-.72 15.13-.51 9.3 1.55 6.85c1.01-1.2 2.62-1.94 4.13-1.94 1.54 0 2.5.87 3.78.87 1.24 0 2-.87 3.78-.87 1.34 0 2.75.73 3.76 1.99-3.3 1.81-2.77 6.52.35 7.93Z" />
    </svg>
  );
}

function PlayStoreIcon({ className = "h-5 w-5" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    >
      <path
        d="M4.1 2.4a1.4 1.4 0 0 0-.6 1.18v16.84c0 .5.23.93.6 1.18L14 12 4.1 2.4Z"
        fill="#22D3EE"
      />
      <path
        d="m14 12 3.3-3.3 3.1 1.78c1.06.6 1.06 2.44 0 3.04L17.3 15.3 14 12Z"
        fill="#FACC15"
      />
      <path d="M4.1 2.4 17.3 8.7 14 12 4.1 2.4Z" fill="#4ADE80" />
      <path d="M4.1 21.6 17.3 15.3 14 12l-9.9 9.6Z" fill="#F87171" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* QR code with a crisp fallback                                       */
/* ------------------------------------------------------------------ */

function QrFallback({ seed = 0 }) {
  const size = 29;
  const cells = [];

  const inFinder = (x, y) => {
    const inBox = (bx, by) => x >= bx && x < bx + 8 && y >= by && y < by + 8;
    return inBox(0, 0) || inBox(size - 8, 0) || inBox(0, size - 8);
  };

  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      if (inFinder(x, y)) continue;
      if ((x * 7 + y * 13 + seed * 17) % 11 < 5) {
        cells.push(<rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" />);
      }
    }
  }

  const finder = (x, y) => (
    <g key={`f-${x}-${y}`}>
      <rect x={x} y={y} width="7" height="7" fill="#111827" />
      <rect x={x + 1} y={y + 1} width="5" height="5" fill="#FFFFFF" />
      <rect x={x + 2} y={y + 2} width="3" height="3" fill="#111827" />
    </g>
  );

  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      className="h-[82px] w-[82px]"
      role="img"
      aria-label="Scan to download the Ecohomely app"
    >
      <rect width={size} height={size} fill="#FFFFFF" />
      <g fill="#111827">{cells}</g>
      {finder(1, 1)}
      {finder(size - 8, 1)}
      {finder(1, size - 8)}
    </svg>
  );
}

function QrCode({ src, alt, seed }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) return <QrFallback seed={seed} />;

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      className="h-[82px] w-[82px] object-contain"
    />
  );
}

/* ------------------------------------------------------------------ */
/* Phone fallbacks                                                     */
/* ------------------------------------------------------------------ */

function SplashFallback({ iconSrc }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-white px-3">
      {iconSrc ? (
        <img
          src={iconSrc}
          alt=""
          aria-hidden="true"
          className="site-logo object-contain"
        />
      ) : (
        <span className="grid h-10 w-10 place-items-center rounded-full bg-[#036246] text-xl font-black text-white">
          e
        </span>
      )}
      <p className="text-[11px] font-extrabold tracking-[0.14em] text-[#036246]">
        ECOHOMELY
      </p>
      <span className="h-[2px] w-10 rounded-full bg-[#F5C518]" />
    </div>
  );
}

function HomeFallback() {
  const services = ["Electrician", "Plumber", "AC Repair", "Cleaning"];

  return (
    <div className="flex h-full w-full flex-col bg-[#F4F7F5] text-left">
      <div className="bg-[#036246] px-3 pb-4 pt-8 text-white">
        <p className="text-[7px] text-white/80">Hi, Priya</p>
        <p className="text-[10px] font-bold">Good Morning!</p>
        <div className="mt-2 flex items-center gap-1 rounded-md bg-white px-2 py-1 text-[6px] text-[#6B7280]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#036246]" />
          What do you want to buy?
        </div>
      </div>

      <div className="px-3 pt-2">
        <div className="rounded-lg bg-[#F5C518] px-2 py-1.5">
          <p className="text-[6px] font-bold text-[#111827]">
            Exclusive Offers For You
          </p>
          <p className="text-[5px] text-[#4B5563]">Up to 30% off</p>
        </div>

        <p className="mb-1 mt-2 text-[7px] font-bold text-[#111827]">
          Popular Services
        </p>
        <div className="grid grid-cols-2 gap-1.5">
          {services.map((service) => (
            <div key={service} className="rounded-md bg-white p-1.5 shadow-sm">
              <span className="mb-1 block h-4 w-4 rounded bg-[#E6F4EF]" />
              <p className="text-[5.5px] font-semibold text-[#111827]">
                {service}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function PhoneScreen({ src, alt, fallback }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) return fallback;

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      className="h-full w-full object-cover object-top"
    />
  );
}

function MaskCornerBackground({ maskSrc }) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {/* Rich emerald & primary green depth glow */}
      <div
        style={{
          background:
            "radial-gradient(circle at 82% 22%, rgba(16, 185, 129, 0.24), transparent 52%), radial-gradient(circle at 18% 85%, rgba(3, 98, 70, 0.45), transparent 60%)",
        }}
        className="absolute inset-0"
      />

      {!maskSrc || failed ? (
        <span className="absolute -bottom-28 -left-24 h-[360px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(250,204,21,0.68)_0%,rgba(217,232,68,0.34)_38%,rgba(132,204,22,0.14)_62%,transparent_78%)] blur-2xl" />
      ) : (
        <img
          src={maskSrc}
          alt=""
          onError={() => setFailed(true)}
          className="absolute bottom-0 left-0 h-full w-auto max-w-[65%] select-none object-cover object-left-bottom"
        />
      )}

      {/* Primary-green tint wash over the background */}
      <div
        style={{
          backgroundColor: "var(--Brand-Ecohomely-color-primary, #036246)",
        }}
        className="absolute inset-0 opacity-30"
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Banner                                                              */
/* ------------------------------------------------------------------ */

export default function YourNeedsYourChoiceBanner({
  appStoreUrl = "#",
  playStoreUrl = "#",
  iconSrc = ecohomelyIcon,
  customerQr = customerQrImg,
  partnerQr = partnerQrImg,
  splashSrc = splashScreenImg,
  homeSrc = homeScreenImg,
  maskGroupSrc = maskGroupImg,
  framed = false,
  flush = false,
}) {
  const banner = (
    <div
      style={{
        backgroundColor: "var(--Brand-Ecohomely-color-primary, #036246)",
        backgroundImage:
          "linear-gradient(135deg, var(--Brand-Ecohomely-color-primary, #036246) 0%, #047857 55%, #024d37 100%)",
      }}
      className={`relative flex w-full ${
        flush ? "max-w-none" : "max-w-[1192px]"
      } flex-col items-center justify-between gap-8 overflow-hidden rounded-[10px] px-6 pb-0 pt-10 sm:px-10 lg:h-[443px] lg:flex-row lg:gap-6 lg:px-12 lg:py-0 xl:gap-10 xl:px-16`}
    >
      {/* Mask group background + green depth & primary tint */}
      <MaskCornerBackground maskSrc={maskGroupSrc} />

      {/* Left: copy, QR cards, store buttons */}
    {/* Left: copy, QR cards, store buttons */}
      <div className="relative z-10 flex min-w-0 max-w-[560px] flex-col items-start">
        <h2
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            lineHeight: "100%",
            letterSpacing: "0%",
          }}
          className="mb-3 font-extrabold tracking-normal text-white text-[clamp(24px,6vw,42px)] sm:whitespace-nowrap lg:text-[42px]"
        >
          Your Needs. Your Choice.
        </h2>

        <p
          style={{
            fontFamily:
              'var(--Font-Family-Body, "Plus Jakarta Sans", sans-serif)',
            fontSize: "var(--Size-Text-lg, 16px)",
            lineHeight: "var(--Line-Height-Body-lg, 24px)",
            letterSpacing: "var(--Letter-Spacing-None, 0em)",
          }}
          className="mb-7 max-w-[440px] font-normal text-[#ECFDF5]/90"
        >
          Download the Ecohomely app and connect with a trusted local
          professional today.
        </p>

        <div className="flex flex-wrap items-stretch gap-3.5">
          {/* Customer QR */}
          <div className="flex w-[104px] flex-col items-center rounded-[10px] border border-[#A7F3D0]/30 bg-white p-1.5 shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#34D399] hover:shadow-lg">
            <span className="mb-1.5 w-full rounded-[5px] bg-[#F5C518] py-0.5 text-center text-[9px] font-extrabold tracking-tight text-[#111827]">
              Customer App
            </span>
            <QrCode
              src={customerQr}
              alt="QR code to download the Ecohomely Customer App"
              seed={2}
            />
          </div>

          {/* Worker QR */}
          <div className="flex w-[104px] flex-col items-center rounded-[10px] border border-[#A7F3D0]/30 bg-white p-1.5 shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#34D399] hover:shadow-lg">
            <span className="mb-1.5 w-full rounded-[5px] bg-[#F5C518] py-0.5 text-center text-[9px] font-extrabold tracking-tight text-[#111827]">
              Worker App
            </span>
            <QrCode
              src={partnerQr}
              alt="QR code to download the Ecohomely Worker App"
              seed={5}
            />
          </div>

          {/* Store buttons */}
          <div className="flex flex-col justify-between gap-2.5">
            <a
              href={appStoreUrl}
              onClick={(event) => {
                if (!appStoreUrl || appStoreUrl === "#") event.preventDefault();
              }}
              target={appStoreUrl && appStoreUrl !== "#" ? "_blank" : undefined}
              rel={appStoreUrl && appStoreUrl !== "#" ? "noopener noreferrer" : undefined}
              aria-label="Download Ecohomely on the App Store"
              className="flex min-w-[156px] items-center gap-2.5 rounded-[8px] border border-[#A7F3D0]/30 bg-white px-4 py-2.5 text-[#111827] shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#34D399] hover:bg-[#ECFDF5] hover:shadow-lg"
            >
              <AppleIcon className="h-5 w-5 fill-[#111827]" />
              <span className="flex flex-col leading-none">
                <span className="text-[9px] font-medium leading-none text-[#4B5563]">
                  Download on the
                </span>
                <span className="text-[14px] font-bold leading-tight text-[#111827]">
                  App Store
                </span>
              </span>
            </a>

            <a
              href={playStoreUrl}
              onClick={(event) => {
                if (!playStoreUrl || playStoreUrl === "#") event.preventDefault();
              }}
              target={playStoreUrl && playStoreUrl !== "#" ? "_blank" : undefined}
              rel={playStoreUrl && playStoreUrl !== "#" ? "noopener noreferrer" : undefined}
              aria-label="Get Ecohomely on Google Play"
              className="flex min-w-[156px] items-center gap-2.5 rounded-[8px] border border-[#A7F3D0]/30 bg-white px-4 py-2.5 text-[#111827] shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#34D399] hover:bg-[#ECFDF5] hover:shadow-lg"
            >
              <PlayStoreIcon className="h-5 w-5" />
              <span className="flex flex-col leading-none">
                <span className="text-[9px] font-semibold leading-none text-[#4B5563]">
                  GET IT ON
                </span>
                <span className="text-[14px] font-bold leading-tight text-[#111827]">
                  Google Play
                </span>
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* Right: overlapping phone mockups */}
      <div className="relative z-10 flex w-full shrink-0 items-end justify-center self-center pt-2 sm:w-auto lg:justify-end lg:self-end lg:pt-8">
        <div className="flex w-full translate-y-2 items-end justify-center sm:w-auto lg:translate-y-3">
          {/* Splash phone (back / left) */}
          <div className="relative z-10 aspect-[9/19] w-[160px] max-w-[calc((100%+1.5rem)/2)] shrink-0 overflow-hidden rounded-t-[26px] border-x-[5px] border-t-[5px] border-[#111827] bg-white shadow-[0_20px_45px_rgba(0,0,0,0.32)] sm:w-[192px] sm:max-w-none">
            <PhoneScreen
              src={splashSrc}
              alt="Ecohomely splash screen with the green e logo and wordmark"
              fallback={<SplashFallback iconSrc={iconSrc} />}
            />
            <span className="absolute left-1/2 top-2.5 z-20 h-3 w-14 -translate-x-1/2 rounded-full bg-[#111827]" />
          </div>

          {/* Home phone (front / right, overlapping) */}
          <div className="relative z-20 -ml-6 aspect-[9/16.6] w-[160px] max-w-[calc((100%+1.5rem)/2)] shrink-0 overflow-hidden rounded-t-[26px] border-x-[5px] border-t-[5px] border-[#111827] bg-white shadow-[-12px_18px_40px_rgba(0,0,0,0.42)] sm:-ml-8 sm:w-[192px] sm:max-w-none">
            <PhoneScreen
              src={homeSrc}
              alt="Ecohomely home dashboard with greeting, offers and popular services"
              fallback={<HomeFallback />}
            />
            <span className="absolute left-1/2 top-2.5 z-20 h-3 w-14 -translate-x-1/2 rounded-full bg-[#111827]" />
          </div>
        </div>
      </div>
    </div>
  );

  const content = framed ? (
    <div className="w-full max-w-[1192px] rounded-[26px] border border-[#D1FAE5] bg-[#F0FDF4] p-2.5 shadow-[0_6px_30px_rgba(3,98,70,0.08)] sm:p-3">
      {banner}
    </div>
  ) : (
    banner
  );

  if (flush) {
    return (
      <section id="your-needs" className="w-full">
        {content}
      </section>
    );
  }

  return (
    <section
      id="your-needs"
      className={`w-full ${
        framed
          ? "bg-[#ECFDF5] pb-8 pt-7 lg:pb-10 lg:pt-8"
          : "bg-white pb-6 pt-6 lg:pb-8 lg:pt-12"
      }`}
    >
      <div
        className={`mx-auto flex w-full max-w-[1440px] justify-center ${
          framed ? "px-4 sm:px-6" : "px-4 sm:px-8 lg:px-14"
        }`}
      >
        {content}
      </div>
    </section>
  );
}