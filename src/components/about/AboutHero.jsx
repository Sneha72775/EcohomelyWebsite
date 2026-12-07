import { Link } from "react-router-dom";
import electricianImg from "../../assets/IMG1.png";
import plumberImg from "../../assets/IMG2.png";
import cleaningImg from "../../assets/IMG3.png";
import carpenterImg from "../../assets/IMG4.png";
import painterImg from "../../assets/IMG5.png";
import acRepairImg from "../../assets/IMG6.png";

const galleryCards = [
  {
    src: painterImg,
    alt: "Ecohomely painter rolling paint onto a wall",
    desktopClass: "lg:h-[160px] lg:w-[13%]",
  },
  {
    src: cleaningImg,
    alt: "Ecohomely cleaning specialists tidying a bright living room",
    desktopClass: "lg:h-[210px] lg:w-[17%]",
  },
  {
    src: acRepairImg,
    alt: "Ecohomely technician servicing an indoor wall air conditioner",
    desktopClass: "lg:h-[250px] lg:w-[19%]",
  },
  {
    src: carpenterImg,
    alt: "Ecohomely carpenter shaping wood in a workshop",
    desktopClass: "lg:h-[155px] lg:w-[17%]",
  },
  {
    src: plumberImg,
    alt: "Ecohomely plumber fixing sink fittings",
    desktopClass: "lg:h-[205px] lg:w-[17%]",
  },
  {
    src: electricianImg,
    alt: "Ecohomely electrician repairing a wall switchboard",
    desktopClass: "lg:h-[235px] lg:w-[14%]",
  },
];

function ArrowCircle() {
  return (
    <span
      aria-hidden="true"
      className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#111827] text-white"
    >
      <svg
        className="h-3 w-3"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
      </svg>
    </span>
  );
}

export default function AboutHero() {
  return (
    <section aria-labelledby="about-hero-heading" className="w-full bg-white pt-6 md:pt-8">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-14">
        {/* Green Hero Banner */}
        <div
          className="relative overflow-hidden rounded-[22px] px-6 py-14 text-center text-white shadow-sm sm:px-12 sm:py-16 lg:rounded-[28px] lg:py-20"
          style={{
            backgroundColor: "#045D43",
            backgroundImage: `
              radial-gradient(ellipse 56% 64% at 50% 52%, rgba(196, 214, 58, 0.44) 0%, rgba(105, 168, 56, 0.24) 42%, rgba(4, 93, 67, 0) 76%),
              linear-gradient(135deg, #034E38 0%, #05694B 52%, #024430 100%)
            `,
          }}
        >
          {/* Subtle Perspective Grid Lines Across Banner */}
          <div
            className="pointer-events-none absolute inset-0 opacity-30"
            style={{
              backgroundImage: `
                linear-gradient(to right, rgba(255, 255, 255, 0.14) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(255, 255, 255, 0.14) 1px, transparent 1px)
              `,
              backgroundSize: "46px 46px",
              transform:
                "perspective(520px) rotateX(20deg) skewY(-10deg) scale(1.3)",
              transformOrigin: "center center",
            }}
          />

          {/* Soft Center Glow Vignette */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 50% 54%, rgba(255, 246, 41, 0.18) 0%, rgba(255, 246, 41, 0) 62%)",
            }}
          />

          <div className="relative z-10 mx-auto flex max-w-[820px] flex-col items-center">
            <nav
              aria-label="Breadcrumb"
              className="mb-4 flex items-center justify-center gap-1.5 text-xs font-medium sm:text-sm"
            >
              <Link
                to="/"
                className="text-white/90 transition-colors hover:text-white"
              >
                Home
              </Link>
              <span aria-hidden="true" className="font-semibold text-[#E8D848]">
                //
              </span>
              <span className="font-semibold text-[#FACC15]">About Us</span>
            </nav>

            <h1
              id="about-hero-heading"
              className="font-jakarta text-2xl font-extrabold uppercase leading-[1.16] tracking-[-0.02em] text-white sm:text-4xl lg:text-[44px] lg:leading-[1.15]"
            >
              <span className="inline-block border-b border-white/25 pb-1.5">
                MAKING HOME SERVICES MORE
              </span>
              <span className="mt-1.5 block">
                ACCESSIBLE AND CONVENIENT
              </span>
            </h1>

            <p className="mt-4 max-w-[540px] text-xs leading-relaxed text-white/85 sm:text-sm">
              Ecohomely exists so that finding a trusted local professional
              never means a dozen phone calls and a leap of faith.
            </p>

            <Link
              to="/services"
              className="font-jakarta mt-7 inline-flex items-center gap-3 rounded-full border border-[#FFFFFF26] bg-[linear-gradient(180deg,#FDD835_0%,#FBC02D_100%)] py-2 pl-5 pr-2 text-xs font-semibold text-[#111827] shadow-sm transition hover:brightness-105 sm:text-sm"
            >
              <span>View All Services</span>
              <ArrowCircle />
            </Link>
          </div>
        </div>

        {/* 6-Photo Service Gallery Strip */}
        <div className="mt-8 grid grid-cols-2 items-center gap-3 sm:grid-cols-3 lg:mt-10 lg:flex lg:items-center lg:justify-between lg:gap-4">
          {galleryCards.map((card) => (
            <div
              key={card.alt}
              className={`h-[160px] overflow-hidden rounded-[14px] bg-gray-100 shadow-sm sm:h-[180px] ${card.desktopClass}`}
            >
              <img
                src={card.src}
                alt={card.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
