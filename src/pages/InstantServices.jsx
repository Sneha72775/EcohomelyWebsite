import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import SectionFrame from "../components/SectionFrame";
import HeroPatternOverlay from "../components/HeroPatternOverlay.jsx";
import ecohomelyIcon from "../assets/Eco.png";
import liveTrackingIcon from "../assets/deliverytracking.svg";
import startCodeIcon from "../assets/calendarcheckin.svg";
import completionCodeIcon from "../assets/progress3.svg";
import electricianImg from "../assets/IMG1.png";
import plumberImg from "../assets/IMG2.png";
import acRepairImg from "../assets/IMG6.png";
import cleaningImg from "../assets/IMG3.png";
import carpenterImg from "../assets/IMG4.png";
import painterImg from "../assets/IMG5.png";
import applianceRepairImg from "../assets/IMG.png";
import proBgImg from "../assets/pro-bg.png";
import proScreen1 from "../assets/chat.svg";
import proScreen2 from "../assets/pro-screen-2.svg";
import proScreen3 from "../assets/pro-screen-3.png";
import proScreen4 from "../assets/pro-screen-4.png";
import proScreen5 from "../assets/pro-screen-5.png";
import splashScreenImg from "../assets/your.png";
import homeScreenImg from "../assets/instantservices.png";
import instaPatientImg from "../assets/instantPattent1.svg";
import instatPatientImg from "../assets/instantPattent2.svg";
import instatPatientImg1 from "../assets/Pattent1.svg";
import LooperImg from "../assets/Looper3.svg";
import YourNeedsYourChoiceBanner from "../components/YourNeedsYourChoiceBanner";
import Footer from "../components/Footer";
import { StoreDownloadButtons } from "../components/howItWorks/HowItWorksShared.jsx";
import plumberImg1 from "../assets/ele.png";
import electricianImg1 from "../assets/ele1.png";
import cleaningImg1 from "../assets/ele2.png";




const SIX_STEPS = [
  {
    step: "01",
    title: "Book in the app",
    description:
      "Describe the job and confirm your address in the Ecohomely app.",
  },
  {
    step: "02",
    title: "Professional is allocated",
    description:
      "The nearest eligible professional is allocated automatically. You do not choose—that is what makes it fast.",
  },
  {
    step: "03",
    title: "Accepted within 5 minutes",
    description:
      "The professional accepts or passes within 5 minutes of allocation.",
  },
  {
    step: "04",
    title: "Pay 50% advance",
    description:
      "Pay half within 10 minutes of acceptance. You cancel in the app if unpaid in time.",
  },
  {
    step: "05",
    title: "Track the arrival",
    description:
      "Follow the professional live as they travel. Share your start code once they arrive.",
  },
  {
    step: "06",
    title: "Work done, pay the rest",
    description:
      "Confirm the completion code at the end, and pay the remaining 50%.",
  },
];

const SAFETY_FEATURES = [
  {
    title: "Live tracking",
    description:
      "Follow the professional on the map while they travel to you.",
    iconSrc: liveTrackingIcon,
    stepClass: "md:col-start-1",
  },
  {
    title: "Start code on arrival",
    description:
      "Only the code you share starts the job—no code, no start.",
    iconSrc: startCodeIcon,
    stepClass: "md:col-start-2 md:mt-[90px]",
  },
  {
    title: "Completion code at the end",
    description:
      "Only the code you share closes the job and releases the final payment step.",
    iconSrc: completionCodeIcon,
    stepClass: "md:col-start-3 md:mt-[180px]",
  },
];

const INSTANT_SERVICES = [
  {
    name: "Electrician",
    badge: "Popular",
    summary: "Wiring, fans, switches & MCB repairs",
    image: electricianImg,
  },
  {
    name: "Plumber",
    badge: "Popular",
    summary: "Leaks, fittings, blockages & bathrooms",
    image: plumberImg,
  },
  {
    name: "AC Repair",
    badge: null,
    summary: "Service, gas refilling, install & repair",
    image: acRepairImg,
  },
  {
    name: "Cleaning",
    badge: "Popular",
    summary: "Deep home cleaning & kitchen care",
    image: cleaningImg,
  },
  {
    name: "Carpenter",
    badge: null,
    summary: "Furniture repair, doors & fittings",
    image: carpenterImg,
  },
  {
    name: "Painter",
    badge: "Popular",
    summary: "Interior & exterior home painting",
    image: painterImg,
  },
  {
    name: "Appliance Repair",
    badge: null,
    summary: "Fridge, washing machine, TV & more",
    image: applianceRepairImg,
  },
];

const PRO_SCREENS = [
  { src: proScreen1, alt: "Ecohomely professional assistant screen" },
  { src: proScreen2, alt: "Ecohomely instant service overview screen" },
  { src: proScreen3, alt: "Ecohomely professional earnings screen" },
  { src: proScreen4, alt: "Ecohomely instant ready checklist screen" },
  { src: proScreen5, alt: "Ecohomely upload documents screen" },
  { src: splashScreenImg, alt: "Ecohomely professional onboarding screen" },
  { src: homeScreenImg, alt: "Ecohomely professional instant jobs screen" },
];

const FAQ_ITEMS = [
  {
    question: "How fast is Instant?",
    answer:
      "Instant is built for jobs that cannot wait. The app shows the expected arrival before you confirm—the exact time depends on professional availability near you.",
  },
  {
    question: "Can I choose my professional?",
    answer:
      "With Instant Services, the nearest verified and eligible professional is allocated automatically so you don't spend time comparing profiles. If you prefer browsing and selecting yourself, use Regular Services.",
  },
  {
    question: "How do I pay?",
    answer:
      "You pay 50% upfront within 10 minutes of the professional accepting the job, share the start code on arrival, and pay the remaining 50% after confirming the completion code.",
  },
  {
    question: "What if I need to cancel?",
    answer:
      "You can manage or cancel directly inside the Ecohomely app before work begins, subject to the booking and allocation window shown in the app.",
  },
];

function BrandTag({ label }) {
  return (
    <div className="mb-2 inline-flex items-center gap-2 text-xs font-semibold text-[#036246]">
      <img
        src={ecohomelyIcon}
        alt=""
        aria-hidden="true"
        className="site-logo object-contain"
      />
      <span>{label}</span>
    </div>
  );
}



export default function InstantServicesPage({
  onDownloadClick,
  onNotifyClick,
  onExploreServicesClick,
}) {
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [proStartIndex, setProStartIndex] = useState(0);

  const visibleProScreens = Array.from({ length: 5 }, (_, offset) => {
    const index = (proStartIndex + offset) % PRO_SCREENS.length;
    return PRO_SCREENS[index];
  });

  const handlePrevPro = () => {
    setProStartIndex((prev) =>
      prev === 0 ? PRO_SCREENS.length - 1 : prev - 1
    );
  };

  const handleNextPro = () => {
    setProStartIndex((prev) => (prev + 1) % PRO_SCREENS.length);
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#111827]">
      <Navbar onDownloadClick={onDownloadClick} activeLabel="Services" />

      <SectionFrame hero>
        {/* 1. Breadcrumb + Green Hero Banner (same background as other pages) */}
      <section className="mx-auto w-full max-w-[1440px] px-4 pt-5 sm:px-8 lg:px-14">
        <div className="relative overflow-hidden rounded-[24px] bg-gradient-to-br from-[#064e36] via-[#036246] to-[#138a4b] px-6 py-10 text-center text-white shadow-sm sm:px-10 sm:py-14 lg:flex lg:h-full lg:flex-col lg:justify-center lg:rounded-[28px] lg:px-12 lg:py-16">
          <HeroPatternOverlay />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 -top-28 h-72 w-72 rounded-full bg-white/10 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-[320px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#A3E635]/20 blur-[90px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[45%] h-48 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FACC15]/15 blur-3xl"
          />

          <div className="relative z-10 mx-auto flex max-w-[854px] flex-col items-center">
            <nav
              aria-label="Breadcrumb"
              className="mb-4 flex items-center justify-center gap-2 text-xs font-medium sm:text-sm"
            >
              <Link to="/" className="text-white/85 transition-colors hover:text-white">
                Home
              </Link>
              <span aria-hidden="true" className="text-white/60">
                ›
              </span>
              <Link to="/services" className="text-white/85 transition-colors hover:text-white">
                Services
              </Link>
              <span aria-hidden="true" className="text-white/60">
                ›
              </span>
              <span className="font-semibold text-[#FACC15]">Instant Services</span>
            </nav>

            <h1
              className="font-jakarta inline-block text-white"
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 700,
                fontSize: "52px",
                lineHeight: "62px",
                letterSpacing: "0%",
                textAlign: "center",
                textTransform: "uppercase",
                textDecoration: "underline",
                textDecorationStyle: "solid",
                textDecorationOffset: "0%",
                textDecorationThickness: "0%",
                textDecorationSkipInk: "auto",
              }}
            >
              <span className="inline-block border-b-2 border-white/90 pb-2">
                NEED IT NOW?
              </span>
            </h1>
            <p className="mt-3.5 max-w-[640px] text-xs leading-relaxed text-white/85 sm:text-sm">
              Instant Services connects you with a verified professional fast for
              the jobs that simply cannot wait. No choosing, no waiting for a
              slot: book in the app and help is on the way.
            </p>

            <div className="mt-5 flex flex-wrap justify-center gap-2.5 text-xs font-medium">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#024733]/80 px-3.5 py-1.5 text-white/95">
                <span className="text-[#34D399]" aria-hidden="true">
                  ✓
                </span>
                <span>Allocated in minutes</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#024733]/80 px-3.5 py-1.5 text-white/95">
                <span className="text-[#34D399]" aria-hidden="true">
                  ✓
                </span>
                <span>50% advance, 50% after work</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#024733]/80 px-3.5 py-1.5 text-white/95">
                <span className="text-[#34D399]" aria-hidden="true">
                  ✓
                </span>
                <span>Live tracking on the way</span>
              </span>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={onDownloadClick}
                className="inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#F5C518] px-5 py-2.5 text-xs font-bold text-[#111827] shadow-xs transition hover:brightness-105 sm:text-sm"
              >
                <span>Download the App</span>
                <span
                  aria-hidden="true"
                  className="grid h-5 w-5 place-items-center rounded-full bg-[#111827] text-xs text-white"
                >
                  →
                </span>
              </button>

              <button
                type="button"
                onClick={onNotifyClick}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-white/20 sm:text-sm"
              >
                <span>Notify Me</span>
                <span
                  aria-hidden="true"
                  className="grid h-4 w-4 place-items-center rounded-full bg-[#F5C518] text-[10px] text-[#111827]"
                >
                  •
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>
      </SectionFrame>

      <SectionFrame>
        {/* 2. How Instant Work — Six Steps + Comparison Cards */}
      <section
        id="how-it-works"
        className="mx-auto max-w-[1192px] px-4 py-14 sm:px-6 lg:px-0"
      >
        <BrandTag label="How Instant Work" />
        <h2 className="text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl">
          From booking to done, in six steps
        </h2>

        <div className="mt-7 grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="overflow-hidden rounded-xl border border-[#E5E7EB] bg-[#F4F7F5] lg:col-span-5">
            <img
              src={homeScreenImg}
              alt="Ecohomely service professional and customer at home"
              className="h-full min-h-[340px] max-h-[430px] w-full object-cover object-top"
            />
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:col-span-7">
            {SIX_STEPS.map((item) => (
              <div
                key={item.step}
                className="flex flex-col justify-between rounded-xl border border-[#E5E7EB] bg-white p-4 transition hover:border-[#036246]/40"
              >
                <div>
                  <div className="mb-2.5 flex items-center gap-2">
                    <span className="grid h-6 w-6 place-items-center rounded-md bg-[#E6F4EF] text-[11px] font-bold text-[#036246]">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-[#111827]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#4B5563]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="relative overflow-hidden rounded-xl bg-[#036246] p-5 text-white sm:p-6">
            <img
              src={instaPatientImg}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute top-0 right-0 h-full w-auto max-w-[58%] select-none object-cover object-right opacity-30"
            />
            <div className="relative z-10 max-w-[82%]">
              <span className="inline-block rounded bg-white/15 px-2.5 py-0.5 text-[11px] font-semibold">
                Regular Services
              </span>
              <h3 className="mt-2.5 text-base font-bold sm:text-lg">
                Choose and compare
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-white/85">
                Pick the professional you like, compare profiles and ratings, and
                book a time that suits you. Chat or call in the app for your
                regular home needs.
              </p>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-xl bg-[#F5C518] p-5 text-[#111827] sm:p-6">
            <img
              src={instatPatientImg}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute top-0 right-0 h-full w-auto max-w-[58%] select-none object-cover object-right opacity-35"
            />
            <div className="relative z-10 max-w-[82%]">
              <span className="inline-block rounded bg-[#111827]/10 px-2.5 py-0.5 text-[11px] font-bold">
                Instant Services
              </span>
              <h3 className="mt-2.5 text-base font-bold sm:text-lg">
                Allocated, not chosen
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#111827]/85">
                The nearest eligible professional is allocated automatically and
                accepts within 5 minutes. Track on the way with your start code,
                then confirm completion.
              </p>
            </div>
          </div>
        </div>
      </section>
      </SectionFrame>

      <SectionFrame>
        {/* 3. Safety Section + 50% Half Upfront Banner */}
    {/* 3. Safety Section + 50% Half Upfront Banner */}
      <section
        id="safety"
        className="mx-auto max-w-[1192px] px-4 py-12 sm:px-6 lg:px-0"
      >
        <BrandTag label="Safety" />
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2 className="text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl">
            Safe, even when it is urgent
          </h2>
          <p className="max-w-[300px] text-xs leading-relaxed text-[#6B7280]">
            Speed never means cutting corners on safety. These protections are
            built into every Instant job.
          </p>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-2 md:grid-cols-3 md:items-start">
          {SAFETY_FEATURES.map((feat) => (
            <div
              key={feat.title}
              style={{
                width: "100%",
                maxWidth: "100%",
                minHeight: "180px",
                borderRadius: "var(--border-radius-lg, 16px)",
                paddingTop: "34.18px",
                paddingRight: "27.35px",
                paddingBottom: "34.18px",
                paddingLeft: "27.35px",
              }}
              className={`flex flex-col justify-between bg-[#036246]/10 opacity-100 transition hover:bg-[#036246]/[0.14] ${feat.stepClass}`}
            >
              <div className="mb-3">
                <img
                  src={feat.iconSrc}
                  alt=""
                  aria-hidden="true"
                  className="h-5 w-5 object-contain"
                />
              </div>
              <div>
                <h3
                  style={{
                    fontFamily:
                      'var(--Font-Family-Heading, "Plus Jakarta Sans", sans-serif)',
                    fontSize: "var(--Size-Heading-Four, 18px)",
                    lineHeight: "var(--Line-Height-Heading-Four, 26px)",
                    letterSpacing: "var(--Letter-Spacing-Mini, -0.01em)",
                  }}
                  className="font-semibold text-[#111827]"
                >
                  {feat.title}
                </h3>
                <p
                  style={{
                    fontFamily:
                      'var(--Font-Family-Body, "Plus Jakarta Sans", sans-serif)',
                    fontSize: "var(--Size-Text-lg, 16px)",
                    lineHeight: "var(--Line-Height-Body-lg, 24px)",
                    letterSpacing: "var(--Letter-Spacing-None, 0em)",
                  }}
                  className="mt-1.5 font-normal text-[#4B5563]"
                >
                  {feat.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="relative mt-5 flex flex-col justify-between gap-6 overflow-hidden rounded-[16px] bg-[#036246] px-6 py-7 text-white sm:flex-row sm:items-end sm:px-8 sm:py-8">
          <img
            src={LooperImg}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute -top-6 -right-8 h-[135%] w-auto max-w-[44%] select-none object-contain object-right-bottom opacity-35"
          />

          <div className="relative z-10 max-w-[600px]">
            <img
              src={ecohomelyIcon}
              alt=""
              aria-hidden="true"
              className="mb-4 h-9 w-9 rounded-full bg-white p-1.5 object-contain shadow-xs"
            />
            <h3 className="text-xl font-bold tracking-tight sm:text-2xl">
              You only ever pay half upfront
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-white/85 sm:text-[13px]">
              Pay 50% as an advance within 10 minutes of acceptance. The
              remaining 50% only comes after the professional arrives and you
              confirm the scope — before the work begins. Everything is paid in
              the app, never in cash outside it.
            </p>
          </div>

          <div className="relative z-10 shrink-0 text-left sm:text-right">
            <div className="text-4xl font-extrabold tracking-tight text-[#4ADE80] sm:text-[42px]">
              50% <span className="text-sm font-semibold text-white">Now</span>
            </div>
            <p className="mt-1 text-[10px] font-medium uppercase tracking-wider text-white/75">
              50% WHEN WORK STARTS
            </p>
          </div>
        </div>
      </section>
      </SectionFrame>

      <SectionFrame>
        {/* 4. What Can Be Instant? */}
      <section
        id="services"
        className="mx-auto max-w-[1192px] px-4 py-12 sm:px-6 lg:px-0"
      >
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <BrandTag label="Services" />
            <h2 className="text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl">
              What can be Instant?
            </h2>
          </div>

          <div className="flex flex-col items-start gap-2.5 sm:items-end">
            <p className="max-w-[260px] text-[11px] leading-snug text-[#6B7280] sm:text-right">
              These are the services planned for Instant at launch. The Ecohomely
              team confirms the final list.
            </p>
            <button
              type="button"
              onClick={onExploreServicesClick}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#F5C518] px-4 py-2 text-xs font-bold text-[#111827] transition hover:brightness-105"
            >
              <span>View Instant Services</span>
              <span
                aria-hidden="true"
                className="grid h-4 w-4 place-items-center rounded-full bg-[#111827] text-[10px] text-white"
              >
                →
              </span>
            </button>
          </div>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {INSTANT_SERVICES.map((service) => (
            <div
              key={service.name}
              style={{
                backgroundImage: `url(${instaPatientImg})`,
                backgroundRepeat: "no-repeat",
                backgroundPosition: "right bottom",
                backgroundSize: "120px auto",
              }}
              className="relative flex flex-col justify-between overflow-hidden rounded-[14px] border border-[#E5E7EB] bg-[#F7FBF9] p-3 transition hover:border-[#036246]/35"
            >
              <img
                src={instaPatientImg}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute -right-3 -bottom-3 h-28 w-auto select-none object-contain opacity-[0.14]"
              />

              <div className="relative z-10">
                <div className="mb-3 h-[112px] w-full overflow-hidden rounded-[10px] bg-[#F3F4F6]">
                  <img
                    src={service.image}
                    alt={service.name}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <h3 className="text-xs font-bold text-[#111827] sm:text-sm">
                    {service.name}
                  </h3>
                  {service.badge && (
                    <span className="rounded bg-[#FEF3C7] px-1.5 py-0.5 text-[10px] font-semibold text-[#B45309]">
                      {service.badge}
                    </span>
                  )}
                </div>
                <p className="mt-1 text-[11px] leading-snug text-[#6B7280]">
                  {service.summary}
                </p>
              </div>
              <button
                type="button"
                onClick={onDownloadClick}
                className="relative z-10 mt-3 inline-flex w-fit cursor-pointer items-center gap-1 text-[11px] font-medium text-[#036246] hover:underline"
              >
                <span>Open in app</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          ))}

          {/* 30+ Services card with pattern background */}
          <div
            style={{
              backgroundImage: `url(${instatPatientImg1})`,
              backgroundRepeat: "no-repeat",
              backgroundPosition: "right bottom",
              backgroundSize: "160px auto",
            }}
            className="relative flex flex-col justify-between overflow-hidden rounded-[14px] bg-[#036246] p-5 text-white"
          >
            <img
              src={instatPatientImg}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute -right-4 -bottom-4 h-36 w-auto select-none object-contain opacity-20"
            />

            <div className="relative z-10">
              <div className="text-3xl font-extrabold leading-none text-[#F5C518] sm:text-4xl">
                30+
              </div>
              <p className="mt-2 text-sm font-bold text-white">
                Services in one App
              </p>
              <p className="mt-2 text-[11px] leading-relaxed text-white/80">
                Tutors, drivers, beauty, smart home, water delivery &amp; more.
              </p>
            </div>
            <button
              type="button"
              onClick={onExploreServicesClick}
              className="relative z-10 mt-5 inline-flex w-fit cursor-pointer items-center gap-2 rounded-full bg-[#F5C518] px-4 py-2 text-xs font-bold text-[#111827] transition hover:brightness-105"
            >
              <span>Explore All</span>
              <span
                aria-hidden="true"
                className="grid h-4 w-4 place-items-center rounded-full bg-[#111827] text-[10px] text-white"
              >
                →
              </span>
            </button>
          </div>
        </div>
      </section>
      </SectionFrame>

      <SectionFrame>
        {/* 5. For Professionals Banner (phones + carousel) */}
      <section className="mx-auto max-w-[1192px] px-4 py-12 sm:px-6 lg:px-0">
        <div className="relative overflow-hidden rounded-[16px] border border-[#E5E7EB] bg-[#DCE8E2] px-6 pb-0 pt-8 text-[#111827] sm:px-10 lg:px-12 lg:pt-10">
          <img
            src={proBgImg}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 h-full w-full select-none object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-b from-white/70 via-white/30 to-white/15"
          />

          <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
            <div className="max-w-[420px]">
              <BrandTag label="For professionals" />
              <h2 className="text-2xl font-bold leading-[1.15] tracking-tight text-[#111827] sm:text-3xl lg:text-[34px]">
                Are you a professional? Earn with Instant.
              </h2>
            </div>

            <div className="flex max-w-[335px] flex-col items-start gap-3.5">
              <p className="text-xs leading-relaxed text-[#1F2937]">
                Instant work needs separate verification and training, activated
                by the Operations Manager. Every offer shows your expected
                earnings before you accept — no surprises.
              </p>
              <StoreDownloadButtons className="mt-0" />
            </div>
          </div>

          {/* 5 phone screens aligned at the bottom */}
          <div className="relative z-10 mt-8 grid grid-cols-2 items-end gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4">
            {visibleProScreens.map((screen, idx) => (
              <div
                key={`${screen.alt}-${proStartIndex}-${idx}`}
                className="fade-up aspect-[9/19.5] overflow-hidden rounded-t-[26px] border-x-[4px] border-t-[4px] border-[#111827] bg-white shadow-xl"
              >
                <img
                  src={screen.src}
                  alt={screen.alt}
                  className="h-full w-full object-cover object-top"
                />
              </div>
            ))}
          </div>

          {/* Bottom-right carousel arrows */}
          <div className="relative z-20 -mt-9 mb-5 flex justify-end gap-2">
            <button
              type="button"
              onClick={handlePrevPro}
              aria-label="Previous professional screen"
              className="grid h-7 w-7 cursor-pointer place-items-center rounded-full bg-white text-xs font-bold text-[#111827] shadow-md transition hover:bg-[#F5C518]"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={handleNextPro}
              aria-label="Next professional screen"
              className="grid h-7 w-7 cursor-pointer place-items-center rounded-full bg-white text-xs font-bold text-[#111827] shadow-md transition hover:bg-[#F5C518]"
            >
              ›
            </button>
          </div>
        </div>
      </section>
      </SectionFrame>

      <SectionFrame>
        {/* 6. FAQ Accordion (circular image cluster like GotSomeQuestions) */}
      <section
        id="faq"
        className="mx-auto max-w-[1192px] px-4 py-12 sm:px-6 lg:px-0"
      >
        <div className="mb-8 flex flex-col justify-between gap-6 sm:flex-row sm:items-start">
          <div className="max-w-[390px]">
            <BrandTag label="Questions" />
            <h2 className="text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
              Instant, answered
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[#6B7280] sm:text-sm">
              Clear answers to help you book, pay, and use Instant with
              confidence.
            </p>
          </div>

          <div className="relative mx-auto h-[205px] w-full max-w-[340px] shrink-0 sm:mx-0">
            <div className="absolute left-2 top-2 z-10 h-28 w-28 overflow-hidden rounded-full border-2 border-dashed border-[#036246] p-2 shadow-sm">
              <img
                src={plumberImg1}
                alt="Ecohomely service professional"
                className="h-full w-full rounded-full border-2 border-white object-cover object-top"
              />
            </div>

            <div className="absolute right-3 top-1 z-10 h-20 w-20 overflow-hidden rounded-full border-2 border-dashed border-[#036246] p-2 shadow-sm">
              <img
                src={cleaningImg1}
                alt="Electrician service professional"
                className="h-full w-full rounded-full border-2 border-white object-cover object-top"
              />
            </div>

            <div className="absolute bottom-1 right-2 z-10 h-24 w-24 overflow-hidden rounded-full border-2 border-dashed border-[#036246] p-2 shadow-sm">
              <img
                src={electricianImg1}
                alt="Ecohomely team member in uniform"
                className="h-full w-full rounded-full border-2 border-white object-cover object-top"
              />
            </div>

            <div className="absolute left-[46%] top-[56%] z-20 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-dashed border-[#036246] p-2 shadow-sm">
              <div className="flex h-full w-full items-center justify-center rounded-full bg-[#036246] shadow-xs">
                <img
                  src={ecohomelyIcon}
                  alt=""
                  aria-hidden="true"
                  className="site-logo object-contain brightness-0 invert"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div
                key={item.question}
                className={`overflow-hidden rounded-[12px] border transition ${
                  isOpen
                    ? "border-[#036246] bg-[#036246] text-white"
                    : "border-[#E5E7EB] bg-white text-[#111827]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between px-5 py-4 text-left text-sm font-bold sm:text-[15px]"
                >
                  <span>{item.question}</span>
                  <span
                    aria-hidden="true"
                    className={`grid h-5 w-5 shrink-0 place-items-center rounded-full text-xs font-bold leading-none ${
                      isOpen
                        ? "bg-white text-[#036246]"
                        : "bg-[#036246] text-white"
                    }`}
                  >
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-xs leading-relaxed text-white/90 sm:text-sm">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
      </SectionFrame>

      <SectionFrame>
        <YourNeedsYourChoiceBanner flush />
      </SectionFrame>

      <Footer className="mt-8 lg:mt-12" />
    </div>
  );
}
