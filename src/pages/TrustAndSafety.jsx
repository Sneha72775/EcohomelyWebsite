import {
  AlertCircle,
  Check,
  PhoneOff,
  Power,
  Star,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import SectionFrame from '../components/SectionFrame';
import HeroPatternOverlay from '../components/HeroPatternOverlay';
import YourNeedsYourChoiceBanner from '../components/YourNeedsYourChoiceBanner';
import Footer from '../components/Footer';
import greenPatternSvg from '../assets/Pattent5.svg';
import yellowPatternSvg from '../assets/Pattent4.svg';
import safetyPatternSvg from '../assets/Pattent2.svg';

const heroBreadcrumbFontStyle = {
  fontFamily: "var(--Font-Family-Body, 'Plus Jakarta Sans', sans-serif)",
  fontWeight: 'var(--Weight-Medium, 500)',
  fontStyle: 'normal',
  fontSize: 'var(--Size-Body-2xl, 24px)',
  lineHeight: 'var(--Line-Height-Body-2xl, 28px)',
  letterSpacing: 'var(--Letter-Spacing-None, 0px)',
  textAlign: 'center',
  width: '611px',
  maxWidth: '100%',
  minHeight: '28px',
  transform: 'rotate(0deg)',
  opacity: 1,
};

const heroHeadingFontStyle = {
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
};

const cardHeadingFontStyle = {
  fontFamily: "var(--Font-Family-Heading, 'Plus Jakarta Sans', sans-serif)",
  fontWeight: 'var(--Weight-Semibold, 600)',
  fontStyle: 'normal',
  fontSize: 'var(--Size-Heading-Three, 24px)',
  lineHeight: 'var(--Line-Height-Heading-Three, 1.3)',
  letterSpacing: 'var(--Letter-Spacing-Mini, -0.02em)',
};

const calloutHeadingFontStyle = {
  fontFamily: "var(--Font-Family-Heading, 'Plus Jakarta Sans', sans-serif)",
  fontWeight: 700,
  fontStyle: 'normal',
  fontSize: 'var(--Size-Heading-Four, 20px)',
  lineHeight: '32px',
  letterSpacing: 'var(--Letter-Spacing-Mini, -0.02em)',
  textAlign: 'center',
};

const pillarTitleFontStyle = {
  fontFamily: "var(--Font-Family-Heading, 'Plus Jakarta Sans', sans-serif)",
  fontWeight: 600,
  fontStyle: 'normal',
  fontSize: '28.4px',
  lineHeight: '33.13px',
  letterSpacing: '-0.24px',
  textTransform: 'capitalize',
};

const pillarDescFontStyle = {
  fontFamily: "var(--Font-Family-Body, 'Plus Jakarta Sans', sans-serif)",
  fontWeight: 'var(--Weight-Regular, 400)',
  fontStyle: 'normal',
  fontSize: '16.57px',
  lineHeight: '23.66px',
  letterSpacing: '0px',
};

const preListingChecks = [
  'Government-issued ID',
  'Phone number verification',
  'Skills & experience assessment',
  'Work photos review',
  'Background check (online & offline)',
  "Agreement to Ecohomely's professional standards",
  'Only after all checks pass does a professional go live on the platform.',
];

const trustPillars = [
  {
    id: 'privacy',
    title: 'Your Number Stays Private',
    desc: 'Chats and calls happen inside the app. Your personal number is never shown to professionals — or anyone else.',
    Icon: PhoneOff,
    align: 'right',
  },
  {
    id: 'reviews',
    title: 'Reviews You Can Trust',
    desc: 'Only customers who actually booked a professional can leave a review. No bought praise, no fake stars.',
    Icon: Star,
    align: 'left',
  },
  {
    id: 'control',
    title: 'You Are In Control',
    desc: 'You choose the professional, you review profiles before connecting, and you manage your account and bookings yourself.',
    Icon: Power,
    align: 'right',
  },
  {
    id: 'report',
    title: 'Report A Problem, Easily',
    desc: 'Something not right? Report it from the app or reach support by email or WhatsApp — we take every report seriously.',
    Icon: AlertCircle,
    align: 'left',
  },
];

const customerSafetyTips = [
  'Keep chats and calls inside the app',
  'Check the verified badge and recent reviews',
  'Agree the work and price clearly before the visit',
  'Never pay in advance to an unknown person',
];

const professionalSafetyTips = [
  'Keep chats and calls inside the app',
  'Confirm the job details before you travel',
  'Keep your profile and documents up to date',
  'Report any misuse to Ecohomely support',
];

function SafetyTipCard({ title, tips }) {
  return (
    <div
      className="group relative overflow-hidden rounded-2xl border border-[#036246]/15 p-6 sm:p-8"
      style={{
        backgroundColor: 'var(--Primary-Brand-Green-green-25, #03624614)',
      }}
    >
      <img
        src={safetyPatternSvg}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover opacity-20 transition-transform duration-700 ease-out group-hover:scale-105"
      />

      <div className="relative z-10">
        <h2 className="text-lg sm:text-[22px] font-bold tracking-tight text-[#111827] mb-5">
          {title}
        </h2>

        <ul className="space-y-3">
          {tips.map((tip) => (
            <li
              key={tip}
              className="flex items-start gap-2.5 text-xs sm:text-[13px] font-medium text-[#1F2937] leading-relaxed"
            >
              <span
                aria-hidden="true"
                className="mt-0.5 w-4 h-4 rounded-full bg-[#036246] text-white flex items-center justify-center shrink-0"
              >
                <Check className="w-2.5 h-2.5 stroke-[3]" />
              </span>
              <span>{tip}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function TrustAndSafetyPage() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#111827] font-['Plus_Jakarta_Sans',sans-serif] antialiased selection:bg-[#036246] selection:text-white">
      <Navbar activeHref="/trust-safety" downloadHref="#your-needs" />

      {/* ================= HERO BANNER ================= */}
      <SectionFrame>
        <section className="mx-auto w-full max-w-[1440px] px-4 py-4 sm:px-8 sm:py-5 lg:px-14">
          <div
            className="relative overflow-hidden rounded-[22px] lg:rounded-[28px] px-6 sm:px-10 py-14 sm:py-20 flex flex-col items-center justify-center text-center text-white shadow-sm"
            style={{
              backgroundColor: '#045D43',
              backgroundImage: `
              radial-gradient(ellipse 56% 64% at 50% 52%, rgba(196, 214, 58, 0.44) 0%, rgba(105, 168, 56, 0.24) 42%, rgba(4, 93, 67, 0) 76%),
              linear-gradient(135deg, #034E38 0%, #05694B 52%, #024430 100%)
            `,
            }}
          >
            <HeroPatternOverlay />

            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'radial-gradient(circle at 50% 54%, rgba(255, 246, 41, 0.18) 0%, rgba(255, 246, 41, 0) 62%)',
              }}
            />

            <div className="relative z-10 max-w-[780px] mx-auto flex flex-col items-center">
              <p style={heroBreadcrumbFontStyle} className="text-white/90 mb-3">
                Home <span className="mx-1.5 text-[#E8D848] font-semibold">//</span>{' '}
                <span className="text-[#E8D848]">TRUST &amp; SAFETY</span>
              </p>

              <h1 style={heroHeadingFontStyle} className="text-white">
                <span className="inline-block border-b-2 border-white/90 pb-2">
                  YOUR TRUST MATTERS.
                </span>
                <br />
                <span className="mt-2 inline-block border-b-2 border-white/90 pb-2">
                  YOUR HOME MATTERS MORE.
                </span>
              </h1>

              <p className="mt-3.5 text-xs sm:text-[13px] text-white/90 max-w-md mx-auto leading-relaxed font-normal">
                An honest look at how Ecohomely protects you — what we check, what
                stays private, and what we cannot promise.
              </p>
            </div>
          </div>
        </section>
      </SectionFrame>

      {/* ================= WHAT WE CHECK / WHAT WE CANNOT GUARANTEE ================= */}
      <SectionFrame>
        <section className="max-w-[1128px] mx-auto px-5 sm:px-8 lg:px-10 pt-14 pb-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {/* Left: Dark Green Verification Card */}
            <div className="group relative overflow-hidden rounded-[22px] bg-gradient-to-br from-[#046B4C] via-[#036246] to-[#024A34] p-7 sm:p-9 text-white shadow-sm flex flex-col justify-between">
              <img
                src={greenPatternSvg}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-20 -right-16 h-64 w-64 rounded-full bg-white/10 blur-2xl"
              />

              <div className="relative z-10">
                <div className="flex items-start justify-between gap-4 mb-6">
                  <h2 style={cardHeadingFontStyle}>
                    What We Check Before Listing
                  </h2>
                </div>

                <ul className="space-y-3">
                  {preListingChecks.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs sm:text-[13px] text-white/95 leading-relaxed"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-0.5 w-4 h-4 rounded-full bg-white text-[#036246] flex items-center justify-center shrink-0"
                      >
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right: Yellow Honesty Card */}
            <div className="group relative overflow-hidden rounded-[22px] bg-gradient-to-br from-[#FFE053] via-[#F7CB2D] to-[#EAB308] p-7 sm:p-9 text-[#111827] shadow-sm flex flex-col justify-between">
              <img
                src={yellowPatternSvg}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover opacity-50 transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-16 -right-16 h-56 w-56 rounded-full bg-white/25 blur-2xl"
              />

              <div className="relative z-10">
                <h2 style={cardHeadingFontStyle} className="mb-4">
                  What We Cannot Guarantee
                </h2>
                <p className="text-xs sm:text-[13.5px] text-[#1F2937] leading-relaxed max-w-[460px]">
                  Verification confirms who a professional is — it cannot
                  guarantee the quality of every job. This is why real customer
                  reviews matter, why you choose who to hire, and why our support
                  team steps in when something goes wrong.
                </p>
              </div>

              <div className="relative z-10 mt-8 rounded-xl bg-black/8 border border-black/10 px-5 py-4 text-center">
                <p style={calloutHeadingFontStyle} className="text-[#111827]">
                  We will never claim &ldquo;100% safe&rdquo;.
                  <br />
                  Honest is safer.
                </p>
              </div>
            </div>
          </div>
        </section>
      </SectionFrame>

      {/* ================= STAGGERED 4 TRUST PILLARS WITH DASHED ARCS ================= */}
      <SectionFrame>
        <section className="max-w-[1128px] mx-auto px-5 sm:px-8 lg:px-10 py-14">
          <div className="relative mx-auto max-w-[820px]">
            {/* Curved dashed connectors on md+ */}
            <svg
              aria-hidden="true"
              viewBox="0 0 820 680"
              fill="none"
              className="hidden md:block pointer-events-none absolute inset-0 h-full w-full"
              preserveAspectRatio="none"
            >
              {/* Card 1 (top-right) -> Card 2 (mid-left) */}
              <path
                d="M 480 42 C 330 30, 210 95, 195 170"
                stroke="#9CA3AF"
                strokeWidth="1.5"
                strokeDasharray="6 6"
                strokeLinecap="round"
              />
              {/* Card 2 (mid-left) -> Card 3 (mid-right) */}
              <path
                d="M 335 230 C 495 225, 610 290, 625 365"
                stroke="#9CA3AF"
                strokeWidth="1.5"
                strokeDasharray="6 6"
                strokeLinecap="round"
              />
              {/* Card 3 (mid-right) -> Card 4 (bottom-left) */}
              <path
                d="M 485 430 C 330 425, 210 490, 195 565"
                stroke="#9CA3AF"
                strokeWidth="1.5"
                strokeDasharray="6 6"
                strokeLinecap="round"
              />
            </svg>

            <div className="relative z-10 flex flex-col gap-6 md:gap-10">
              {trustPillars.map((pillar) => {
                const PillarIcon = pillar.Icon;
                const isRight = pillar.align === 'right';
                return (
                  <div
                    key={pillar.id}
                    className={`flex ${
                      isRight ? 'md:justify-end' : 'md:justify-start'
                    }`}
                  >
                    <article className="w-full md:w-[340px] rounded-2xl bg-white border border-gray-100 p-6 shadow-[0_14px_38px_rgba(17,24,39,0.07)]">
                      <div className="w-8 h-8 rounded-lg bg-[#0362461A] border border-[#036246]/20 flex items-center justify-center text-[#036246] mb-3.5">
                        <PillarIcon className="w-4 h-4" />
                      </div>
                      <h3 style={pillarTitleFontStyle} className="text-[#111827]">
                        {pillar.title}
                      </h3>
                      <p style={pillarDescFontStyle} className="mt-1.5 text-[#6B7280]">
                        {pillar.desc}
                      </p>
                    </article>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </SectionFrame>

      {/* ================= SAFETY TIPS FOR CUSTOMERS & PROFESSIONALS ================= */}
      <SectionFrame>
        <section className="max-w-[1128px] mx-auto px-5 sm:px-8 lg:px-10 pt-10 pb-14">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <SafetyTipCard
              title="Safety Tips For Customers"
              tips={customerSafetyTips}
            />
            <SafetyTipCard
              title="Safety Tips For Professionals"
              tips={professionalSafetyTips}
            />
          </div>
        </section>
      </SectionFrame>

      <SectionFrame>
        <YourNeedsYourChoiceBanner />
      </SectionFrame>
      <SectionFrame
        className="border-b-0"
        innerClassName="bg-[#036246]"
        showInnerBorder={false}
      >
        <Footer showTopBadge={false} />
      </SectionFrame>
    </div>
  );
}