import { useState } from "react";
import ecohomelyIcon from "../../assets/Eco.png";
import patternSvg from "../../assets/Pattent1.svg"; // <-- Update filename if needed (e.g., pattern2.svg)

const impactStats = [
  {
    value: "2.5k+",
    label: "Our Customers",
    featured: false,
  },
  {
    value: "1000+",
    label: "Professional Experts",
    featured: false,
  },
  {
    value: "99%",
    label: "Customer Satisfaction Rate",
    featured: true,
    ctaLabel: "Explore our Apps",
    ctaHref: "#your-needs",
  },
  {
    value: "4.9+",
    label: "Average Rating",
    featured: false,
  },
];

const logoStyle = {
  width: "30px",
  height: "31px",
  borderRadius: "94.5px",
  transform: "rotate(0deg)",
  opacity: 1,
};

const eyebrowFontStyle = {
  fontFamily: "var(--Font-Family-Body, 'Plus Jakarta Sans', sans-serif)",
  fontWeight: "var(--Weight-Medium, 500)",
  fontStyle: "normal",
  fontSize: "var(--Size-Body-2xl, 24px)",
  lineHeight: "var(--Line-Height-Body-2xl, 1.35)",
  letterSpacing: "var(--Letter-Spacing-None, 0em)",
};

const valueFontStyle = {
  fontFamily: "var(--Font-Family-Heading, 'Plus Jakarta Sans', sans-serif)",
  fontWeight: 700,
  fontStyle: "normal",
  fontSize: "var(--Size-Heading-One, 36px)",
  lineHeight: "var(--Line-Height-Heading-One, 1.08)",
  letterSpacing: "var(--Letter-Spacing-Mini, -0.025em)",
};

const labelFontStyle = {
  fontFamily: "var(--Font-Family-Body, 'Plus Jakarta Sans', sans-serif)",
  fontWeight: "var(--Weight-Medium, 500)",
  fontStyle: "normal",
  fontSize: "12.5px",
  lineHeight: "1.4",
  letterSpacing: "var(--Letter-Spacing-None, 0em)",
};

function ArrowCircle() {
  return (
    <span
      aria-hidden="true"
      className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#111827] text-white"
    >
      <svg
        className="h-2.5 w-2.5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
      </svg>
    </span>
  );
}

export default function AboutImpactSection({ iconSrc = ecohomelyIcon }) {
  const [iconFailed, setIconFailed] = useState(false);

  return (
    <section className="w-full bg-white py-10 lg:py-14">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-14">
        <div className="mx-auto max-w-[1160px]">
          <div className="mb-3 flex items-center gap-2.5">
            {!iconFailed && iconSrc ? (
              <img
                src={iconSrc}
                alt=""
                aria-hidden="true"
                onError={() => setIconFailed(true)}
                style={logoStyle}
                className="site-logo object-contain"
              />
            ) : (
              <span
                style={logoStyle}
                className="grid shrink-0 place-items-center bg-[#036246] text-xs font-black text-white"
              >
                e
              </span>
            )}
            <p style={eyebrowFontStyle} className="text-[#111827]">
              Our Impact
            </p>
          </div>

          <h2 className="font-jakarta text-3xl font-bold leading-tight tracking-[-0.02em] text-[#111827] sm:text-4xl lg:text-[42px]">
            Connecting Communities
          </h2>

          <div className="mt-8 grid grid-cols-1 items-start gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {impactStats.map((item) =>
              item.featured ? (
                <article
                  key={item.label}
                  className="group relative flex min-h-[184px] flex-col justify-between overflow-hidden rounded-[14px] bg-[#036246] p-6 text-white shadow-[0_14px_30px_rgba(3,98,70,0.18)] transition-transform duration-300 hover:-translate-y-0.5"
                >
                  <img
                    src={patternSvg}
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="relative z-10">
                    <p style={valueFontStyle} className="text-white">
                      {item.value}
                    </p>
                    <p style={labelFontStyle} className="mt-2 text-white/85">
                      {item.label}
                    </p>
                  </div>

                  <a
                    href={item.ctaHref}
                    className="relative z-10 mt-6 inline-flex w-full items-center justify-between gap-2 rounded-full bg-[linear-gradient(180deg,#FDD835_0%,#FBC02D_100%)] py-2 pl-4 pr-2 text-xs font-semibold text-[#111827] shadow-sm transition hover:brightness-105"
                  >
                    <span>{item.ctaLabel}</span>
                    <ArrowCircle />
                  </a>
                </article>
              ) : (
                <article
                  key={item.label}
                  className="flex min-h-[118px] flex-col justify-center rounded-[14px] border border-[#E2ECE7] bg-[#EDF3F0] p-6"
                >
                  <p style={valueFontStyle} className="text-[#111827]">
                    {item.value}
                  </p>
                  <p style={labelFontStyle} className="mt-2 text-[#4B5563]">
                    {item.label}
                  </p>
                </article>
              ),
            )}
          </div>
        </div>
      </div>
    </section>
  );
}