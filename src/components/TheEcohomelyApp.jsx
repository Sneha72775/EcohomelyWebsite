import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import ecohomelyIcon from "../assets/Eco.png";
import ecoAppBackground from "../assets/Ecoapp.png";
import splashPhone from "../assets/iPhone 14 Pro.png";
import rolePhone from "../assets/iPhone 14 Pro1.png";
import homePhone from "../assets/iPhone 14 Pro2.png";
import bookingPhone from "../assets/iPhone 14 Pro3.png";
import callPhone from "../assets/iPhone 14 Pro4.png";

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

function StoreBadge({ href, icon, topLine, bottomLine, label }) {
  return (
    <a
      href={href || "#"}
      onClick={(event) => {
        if (!href || href === "#") event.preventDefault();
      }}
      target={href && href !== "#" ? "_blank" : undefined}
      rel={href && href !== "#" ? "noopener noreferrer" : undefined}
      aria-label={label}
      className="flex items-center gap-2.5 rounded-lg border border-black/80 bg-black px-4 py-2 text-white shadow-sm transition hover:bg-neutral-900"
    >
      {icon}
      <span className="flex flex-col items-start leading-none">
        <span className="text-[9px] leading-none text-white/80">
          {topLine}
        </span>
        <span className="mt-0.5 text-[14px] font-semibold leading-tight">
          {bottomLine}
        </span>
      </span>
    </a>
  );
}

/* ------------------------------------------------------------------ */
/* Local phone mockup images                                           */
/* ------------------------------------------------------------------ */

const phoneScreens = [
  {
    id: "splash",
    label: "Ecohomely splash screen",
    alt: "Ecohomely app splash screen",
    source: splashPhone,
  },
  {
    id: "role",
    label: "Choose your role onboarding",
    alt: "Choose your role inside the Ecohomely app",
    source: rolePhone,
  },
  {
    id: "home",
    label: "Home dashboard",
    alt: "Ecohomely home dashboard with popular services",
    source: homePhone,
  },
  {
    id: "booking",
    label: "Booking details",
    alt: "Ecohomely booking details and pricing screen",
    source: bookingPhone,
  },
  {
    id: "call",
    label: "Active voice call",
    alt: "Ecohomely in-app call with a verified electrician",
    source: callPhone,
  },
];

const defaultScreenSources = phoneScreens.map((screen) => screen.source);

function PhoneImage({ src, alt, label }) {
  const [imageFailed, setImageFailed] = useState(false);

  if (!src || imageFailed) {
    return (
      <div className="flex aspect-[211/430] w-full flex-col items-center justify-center rounded-[28px] border-[5px] border-[#111827] bg-gradient-to-b from-[#F4F9F5] to-[#DDEBE2] px-3 text-center shadow-[0_20px_35px_rgba(0,0,0,0.28)]">
        <span className="grid h-8 w-8 place-items-center rounded-xl bg-[#006B4B] text-lg font-black text-white">
          e
        </span>
        <p className="mt-2 text-[7px] font-semibold text-[#006B4B]">{label}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setImageFailed(true)}
      className="h-auto w-full drop-shadow-[0_20px_35px_rgba(0,0,0,0.28)] transition-transform duration-300 hover:-translate-y-1"
    />
  );
}

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */

export default function TheEcohomelyApp({
  appStoreUrl = "#",
  playStoreUrl = "#",
  backgroundSrc = ecoAppBackground,
  iconSrc = ecohomelyIcon,
  screenSources = defaultScreenSources,
}) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isDesktop, setIsDesktop] = useState(false);
  const [atScrollEnd, setAtScrollEnd] = useState(false);
  const [backgroundFailed, setBackgroundFailed] = useState(false);
  const [iconFailed, setIconFailed] = useState(false);
  const trackRef = useRef(null);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    const syncViewport = () => {
      setIsDesktop(query.matches);
      setActiveSlide(0);
      setAtScrollEnd(false);
      if (!query.matches && trackRef.current) {
        trackRef.current.scrollLeft = 0;
      }
    };

    syncViewport();
    query.addEventListener?.("change", syncViewport);
    return () => query.removeEventListener?.("change", syncViewport);
  }, []);

  const orderedScreens = phoneScreens.map((screen, index) => ({
    ...screen,
    source: screenSources[index] || screen.source,
  }));

  // All five phones are visible on desktop, so the arrows shift the screen set.
  // Below desktop the arrows move the horizontal snap carousel.
  const visibleScreens = isDesktop
    ? orderedScreens.map(
        (_, index) =>
          orderedScreens[(index + activeSlide) % orderedScreens.length],
      )
    : orderedScreens;

  const goToSlide = (direction) => {
    const next = Math.min(
      visibleScreens.length - 1,
      Math.max(0, activeSlide + direction),
    );

    if (next === activeSlide) return;
    setActiveSlide(next);

    if (!isDesktop && trackRef.current) {
      const track = trackRef.current;
      const nextCard = track.children[next];
      if (nextCard) {
        track.scrollTo({
          left: Math.min(
            nextCard.offsetLeft,
            track.scrollWidth - track.clientWidth,
          ),
          behavior: "smooth",
        });
      }
    }
  };

  const syncSlideFromScroll = () => {
    if (isDesktop || !trackRef.current) return;

    const track = trackRef.current;
    const trackLeft = track.getBoundingClientRect().left;
    let closest = 0;
    let closestDistance = Number.POSITIVE_INFINITY;

    Array.from(track.children).forEach((card, index) => {
      const distance = Math.abs(card.getBoundingClientRect().left - trackLeft);
      if (distance < closestDistance) {
        closestDistance = distance;
        closest = index;
      }
    });

    setActiveSlide(closest);
    setAtScrollEnd(
      track.scrollLeft + track.clientWidth >= track.scrollWidth - 2,
    );
  };

  return (
    <section id="download-app" className="w-full bg-white py-12 md:py-16">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-14">
        <div className="relative flex min-h-[760px] w-full flex-col justify-between overflow-hidden bg-[#DFEDF7] px-6 pb-10 pt-12 sm:px-12 lg:h-[927px] lg:px-20 lg:pb-14 lg:pt-16">
          {/* Full-bleed scenic background */}
          <div className="absolute inset-0 z-0">
            {!backgroundFailed && (
              <img
                src={backgroundSrc}
                alt=""
                aria-hidden="true"
                onError={() => setBackgroundFailed(true)}
                className="h-full w-full object-cover object-center"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-b from-[#EAF2F8]/85 via-transparent to-black/20" />
          </div>

          {/* Header */}
          <div className="relative z-10 mx-auto flex w-full max-w-[1200px] flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <div className="mb-3 flex items-center gap-2">
                {!iconFailed && iconSrc ? (
                  <img
                    src={iconSrc}
                    alt=""
                    aria-hidden="true"
                    onError={() => setIconFailed(true)}
                    className="h-4 w-4 shrink-0 object-contain"
                  />
                ) : (
                  <span className="grid h-4 w-4 shrink-0 place-items-center rounded bg-[#006B4B] text-[10px] font-black text-white">
                    e
                  </span>
                )}
                <p className="text-[13px] font-semibold text-[#111827]">
                  The Ecohomely App
                </p>
              </div>

              <h2 className="text-[34px] font-bold leading-[1.12] tracking-[-0.02em] text-[#111827] sm:text-[42px] lg:text-[46px]">
                <span className="block">Your home, handled</span>{" "}
                <span className="block">from your phone</span>
              </h2>
            </div>

            <div className="max-w-[430px] lg:pt-2">
              <p className="mb-5 text-[14px] leading-[1.55] text-[#374151] sm:text-[15px]">
                Browse services, compare professionals, chat and book —
                everything happens in the app. Download it free and try your
                first service today.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <StoreBadge
                  href={appStoreUrl}
                  icon={<AppleIcon className="h-5 w-5" />}
                  topLine="Download on the"
                  bottomLine="App Store"
                  label="Download Ecohomely on the App Store"
                />
                <StoreBadge
                  href={playStoreUrl}
                  icon={<PlayStoreIcon className="h-5 w-5" />}
                  topLine="GET IT ON"
                  bottomLine="Google Play"
                  label="Get Ecohomely on Google Play"
                />
              </div>
            </div>
          </div>

          {/* Five local phone mockups — snap carousel below desktop */}
          <div
            ref={trackRef}
            onScroll={syncSlideFromScroll}
            className="relative z-10 mx-auto mt-auto grid w-full max-w-[1160px] grid-flow-col auto-cols-[calc((100%_-_1rem)/2)] items-end gap-4 overflow-x-auto scroll-smooth pt-10 snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:auto-cols-[calc((100%_-_2rem)/3)] lg:grid-flow-row lg:auto-cols-auto lg:grid-cols-5 lg:gap-5 lg:overflow-visible lg:pt-16"
          >
            {visibleScreens.map((screen, index) => (
              <div key={`${screen.id}-${index}`} className="snap-start">
                <PhoneImage
                  src={screen.source}
                  alt={screen.alt}
                  label={screen.label}
                />
              </div>
            ))}
          </div>

          {/* Carousel controls */}
          <div className="relative z-10 mx-auto mt-4 flex w-full max-w-[1160px] justify-end pr-1">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => goToSlide(-1)}
                disabled={activeSlide === 0}
                aria-label="Previous phones"
                className="flex h-7 w-7 items-center justify-center rounded-full bg-white/80 text-[#111827] shadow-sm transition hover:bg-white active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 disabled:active:scale-100"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => goToSlide(1)}
                disabled={
                  isDesktop
                    ? activeSlide === visibleScreens.length - 1
                    : atScrollEnd
                }
                aria-label="Next phones"
                className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#111827] shadow-md transition hover:bg-white/95 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 disabled:active:scale-100"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
