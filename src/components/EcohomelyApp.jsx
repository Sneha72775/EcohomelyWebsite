import { useState } from "react";
import {
  BadgeCheck,
  CalendarDays,
  Clock,
  Hammer,
  Home,
  MapPin,
  MessageCircle,
  MicOff,
  Paintbrush,
  PhoneOff,
  Search,
  Snowflake,
  Sparkles,
  User,
  Volume2,
  Wrench,
  Zap,
} from "lucide-react";
import ecohomelyIcon from "../assets/Eco.png";
import ecoAppBackground from "../assets/Ecoapp.png";
import splashScreen from "../assets/iPhone 14 Pro.png";
import professionalScreen from "../assets/iPhone 14 Pro1.png";
import homeScreen from "../assets/iPhone 14 Pro2.png";
import bookingScreen from "../assets/iPhone 14 Pro3.png";
import callScreen from "../assets/iPhone 14 Pro4.png";
import technicianImg from "../assets/IMG1.png";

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
/* Coded fallback screens                                              */
/* ------------------------------------------------------------------ */

function SplashFallback() {
  return (
    <div className="flex h-full flex-col items-center justify-center bg-white px-3 text-center">
      <span className="grid h-14 w-14 place-items-center rounded-[16px] bg-[#006B4B] text-3xl font-black text-white shadow-lg">
        e
      </span>
      <p className="mt-3 text-[11px] font-extrabold tracking-[0.24em] text-[#006B4B]">
        ECOHOMELY
      </p>
      <span className="mt-1 h-[2px] w-12 bg-[#F5C518]" />
      <p className="mt-auto mb-4 text-[7px] font-semibold uppercase tracking-[0.18em] text-neutral-400">
        Made for Your Home
      </p>
    </div>
  );
}

function RoleFallback() {
  return (
    <div className="flex h-full flex-col bg-white">
      <div className="relative h-[54%] shrink-0 overflow-hidden bg-[#E8F2EC]">
        <img
          src={technicianImg}
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover"
        />
        <span className="absolute left-1/2 top-full grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-4 border-white bg-[#006B4B] text-xl font-black text-white shadow-md">
          e
        </span>
      </div>

      <div className="flex min-h-0 flex-1 flex-col bg-[#006B4B] px-3 pb-3 pt-6 text-center text-white">
        <h3 className="text-[11px] font-bold">Choose Your Role</h3>
        <p className="mt-1 text-[6.5px] leading-relaxed text-white/70">
          Tell us how you want to use Ecohomely.
        </p>

        <button
          type="button"
          className="mt-auto rounded-full bg-[#F5C518] py-2 text-[7px] font-bold text-[#111827]"
        >
          Continue as Customer
        </button>
        <button
          type="button"
          className="mt-2 text-[6.5px] font-semibold text-white/85"
        >
          Join as a Professional
        </button>
      </div>
    </div>
  );
}

function HomeFallback() {
  const popularServices = [
    { icon: Wrench, label: "Plumbing" },
    { icon: Zap, label: "Electrical" },
    { icon: Sparkles, label: "Cleaning" },
    { icon: Snowflake, label: "AC Repair" },
    { icon: Paintbrush, label: "Painting" },
    { icon: Hammer, label: "Carpentry" },
  ];

  return (
    <div className="flex h-full flex-col bg-[#F7F8F7]">
      <div className="bg-[#006B4B] px-2.5 pb-2.5 pt-2 text-white">
        <div className="flex items-center justify-between text-[6px] font-semibold">
          <span className="flex items-center gap-1">
            <MapPin className="h-2 w-2" />
            Home • Hyderabad
          </span>
          <span className="grid h-4 w-4 place-items-center rounded-full bg-white/15 text-[5px]">
            AK
          </span>
        </div>
        <div className="mt-2 flex items-center gap-1 rounded-md bg-white/15 px-2 py-1 text-[5.5px] text-white/75">
          <Search className="h-2 w-2" />
          Search for a service
        </div>
      </div>

      <div className="p-2">
        <div className="rounded-lg bg-[#006B4B] p-2 text-white">
          <p className="text-[5px] font-semibold uppercase tracking-[0.12em] text-[#F5C518]">
            Exclusive offer
          </p>
          <p className="mt-0.5 text-[7px] font-bold">Home repair, sorted.</p>
          <p className="text-[5px] text-white/70">
            Up to 20% off this week.
          </p>
        </div>

        <p className="mt-2 text-[6px] font-bold text-[#111827]">
          Popular Services
        </p>
        <div className="mt-1 grid grid-cols-3 gap-1">
          {popularServices.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="rounded-md bg-white p-1 text-center shadow-sm"
            >
              <span className="mx-auto grid h-4 w-4 place-items-center rounded-full bg-[#E8F5EE] text-[#006B4B]">
                <Icon className="h-2 w-2" />
              </span>
              <p className="mt-0.5 text-[4.5px] font-medium text-[#374151]">
                {label}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-auto flex items-center justify-around border-t border-black/5 bg-white py-1.5 text-[4.5px] text-[#9CA3AF]">
        <span className="flex flex-col items-center gap-0.5 font-semibold text-[#006B4B]">
          <Home className="h-2 w-2" />
          Home
        </span>
        <span className="flex flex-col items-center gap-0.5">
          <CalendarDays className="h-2 w-2" />
          Bookings
        </span>
        <span className="flex flex-col items-center gap-0.5">
          <MessageCircle className="h-2 w-2" />
          Chat
        </span>
        <span className="flex flex-col items-center gap-0.5">
          <User className="h-2 w-2" />
          Profile
        </span>
      </div>
    </div>
  );
}

function BookingFallback() {
  return (
    <div className="flex h-full flex-col bg-white">
      <div className="bg-[#006B4B] px-2.5 pb-2 pt-2 text-white">
        <p className="text-[7px] font-bold">Booking Details</p>
        <p className="text-[5px] text-white/70">Your service is almost booked</p>
      </div>

      <div className="space-y-1.5 p-2">
        <div className="rounded-lg border border-black/5 p-1.5">
          <div className="flex items-center gap-1.5">
            <img
              src={technicianImg}
              alt=""
              aria-hidden="true"
              className="h-6 w-6 rounded-full object-cover"
            />
            <div>
              <p className="text-[6px] font-bold text-[#111827]">
                Rajesh Kumar
              </p>
              <p className="text-[5px] text-[#6B7280]">Electrician · 4.9 ★</p>
            </div>
          </div>

          <div className="mt-1.5 flex items-center gap-1 text-[5px] text-[#374151]">
            <CalendarDays className="h-2 w-2 text-[#006B4B]" />
            12 Dec 2025
            <Clock className="ml-1 h-2 w-2 text-[#006B4B]" />
            10:00 AM
          </div>

          <div className="mt-1 flex items-start gap-1 text-[5px] text-[#6B7280]">
            <MapPin className="mt-[1px] h-2 w-2 shrink-0 text-[#006B4B]" />
            Hitech City, Hyderabad
          </div>
        </div>

        <div className="rounded-lg bg-[#F7F8F7] p-1.5 text-[5px] text-[#4B5563]">
          <div className="flex justify-between">
            <span>Service charge</span>
            <span>₹499</span>
          </div>
          <div className="mt-0.5 flex justify-between">
            <span>Visit fee</span>
            <span>₹99</span>
          </div>
          <div className="mt-1 flex justify-between border-t border-black/10 pt-1 text-[5.5px] font-bold text-[#111827]">
            <span>Total</span>
            <span>₹598</span>
          </div>
        </div>
      </div>

      <div className="mt-auto p-2">
        <button
          type="button"
          className="w-full rounded-full bg-[#006B4B] py-2 text-[6.5px] font-bold text-white"
        >
          Confirm Booking
        </button>
      </div>
    </div>
  );
}

function CallFallback() {
  return (
    <div className="flex h-full flex-col items-center bg-white px-3 py-4 text-center">
      <img
        src={technicianImg}
        alt=""
        aria-hidden="true"
        className="h-16 w-16 rounded-full object-cover ring-4 ring-[#006B4B]/15"
      />
      <p className="mt-2 text-[9px] font-bold text-[#111827]">
        Ramesh Kumar
      </p>
      <p className="flex items-center gap-0.5 text-[5.5px] text-[#6B7280]">
        <BadgeCheck className="h-2 w-2 text-[#006B4B]" />
        Verified Electrician
      </p>

      <p className="mt-3 text-[9px] font-semibold text-[#006B4B]">02:45</p>
      <p className="text-[4.5px] uppercase tracking-[0.16em] text-[#9CA3AF]">
        Call in progress
      </p>

      <div className="mt-auto flex items-center gap-3 pb-2">
        <span className="grid h-7 w-7 place-items-center rounded-full bg-[#F3F4F6] text-[#374151]">
          <MicOff className="h-3 w-3" />
        </span>
        <span className="grid h-7 w-7 place-items-center rounded-full bg-[#F3F4F6] text-[#374151]">
          <Volume2 className="h-3 w-3" />
        </span>
        <span className="grid h-8 w-8 place-items-center rounded-full bg-[#DC2626] text-white shadow-md">
          <PhoneOff className="h-3.5 w-3.5" />
        </span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Phone frame                                                         */
/* ------------------------------------------------------------------ */

function PhoneMockup({ image, alt, fallback }) {
  const [imageFailed, setImageFailed] = useState(false);
  const showImage = Boolean(image) && !imageFailed;

  return (
    <div className="relative mx-auto w-full max-w-[211px]">
      {showImage ? (
        <img
          src={image}
          alt={alt}
          loading="lazy"
          onError={() => setImageFailed(true)}
          className="h-auto w-full drop-shadow-[0_22px_38px_rgba(0,0,0,0.3)]"
        />
      ) : (
        <div className="relative flex aspect-[9/19] w-full flex-col overflow-hidden rounded-[28px] border-[5px] border-[#111827] bg-white shadow-[0_20px_45px_rgba(0,0,0,0.28)]">
          <div className="mx-auto mt-2 h-3 w-14 shrink-0 rounded-full bg-black" />
          <div className="min-h-0 flex-1 overflow-hidden">{fallback}</div>
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Store badge                                                         */
/* ------------------------------------------------------------------ */

function StoreButton({ href, onClick, icon, topLine, bottomLine, label }) {
  const handleClick = (event) => {
    if (onClick) {
      onClick(event);
      return;
    }
    if (!href || href === "#") event.preventDefault();
  };

  return (
    <a
      href={href || "#"}
      onClick={handleClick}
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
/* Section                                                             */
/* ------------------------------------------------------------------ */

const defaultScreens = [
  splashScreen,
  professionalScreen,
  homeScreen,
  bookingScreen,
  callScreen,
];

const phoneScreens = [
  {
    id: "splash",
    alt: "Ecohomely app splash screen",
    Fallback: SplashFallback,
  },
  {
    id: "role",
    alt: "Choose your professional inside the Ecohomely app",
    Fallback: RoleFallback,
  },
  {
    id: "home",
    alt: "Ecohomely home dashboard with popular services",
    Fallback: HomeFallback,
  },
  {
    id: "booking",
    alt: "Ecohomely booking details and pricing screen",
    Fallback: BookingFallback,
  },
  {
    id: "call",
    alt: "Ecohomely in-app call with a verified electrician",
    Fallback: CallFallback,
  },
];

export default function EcohomelyApp({
  appStoreUrl = "#",
  playStoreUrl = "#",
  onStoreClick,
  backgroundSrc = ecoAppBackground,
  iconSrc = ecohomelyIcon,
  screenSources = defaultScreens,
}) {
  const handleStoreClick = (store) =>
    onStoreClick
      ? (event) => {
          event.preventDefault();
          onStoreClick(store, event);
        }
      : undefined;

  return (
    <section id="download-app" className="w-full bg-white py-12 md:py-16 lg:py-0">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-14">
        <div className="relative flex min-h-[760px] w-full flex-col justify-between overflow-hidden px-6 pb-10 pt-12 sm:px-12 lg:h-[927px] lg:px-16 lg:pb-14 lg:pt-16">
          {/* Full-bleed scenic background */}
          <div className="absolute inset-0 z-0">
            <img
              src={backgroundSrc}
              alt=""
              aria-hidden="true"
              className="h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#EAF2F8]/85 via-transparent to-black/20" />
          </div>

          {/* Header */}
          <div className="relative z-10 mx-auto flex w-full max-w-[1200px] flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <div className="mb-3 flex items-center gap-2">
                <img
                  src={iconSrc}
                  alt=""
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 object-contain"
                />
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
                <StoreButton
                  href={appStoreUrl}
                  onClick={handleStoreClick("app-store")}
                  icon={<AppleIcon className="h-5 w-5" />}
                  topLine="Download on the"
                  bottomLine="App Store"
                  label="Download Ecohomely on the App Store"
                />
                <StoreButton
                  href={playStoreUrl}
                  onClick={handleStoreClick("google-play")}
                  icon={<PlayStoreIcon className="h-5 w-5" />}
                  topLine="GET IT ON"
                  bottomLine="Google Play"
                  label="Get Ecohomely on Google Play"
                />
              </div>
            </div>
          </div>

          {/* Five-phone showcase */}
          <div className="relative z-10 mx-auto mt-auto grid w-full max-w-[1160px] grid-cols-2 items-end gap-4 pt-10 sm:grid-cols-3 lg:grid-cols-5 lg:gap-5 lg:pt-16 [&>*:last-child]:col-span-2 [&>*:last-child]:max-w-[calc((100%_-_1rem)/2)] sm:[&>*:last-child]:col-span-1 sm:[&>*:last-child]:max-w-[211px]">
            {phoneScreens.map(({ id, alt, Fallback }, index) => (
              <PhoneMockup
                key={id}
                image={screenSources?.[index]}
                alt={alt}
                fallback={<Fallback />}
              />
            ))}
          </div>

          {/* Pagination dots */}
          <div className="relative z-10 mx-auto mt-4 flex w-full max-w-[1160px] justify-end pr-2">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-white shadow" />
              <span className="h-2 w-2 rounded-full bg-white/50" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
