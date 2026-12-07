import { useState } from "react";
import ecohomelyIcon from "../../assets/Eco.png";
import GreenSpiralOverlay from "../GreenSpiralOverlay.jsx";

const impactStats = [
  {
    value: "2.5k+",
    label: "Our Customers",
    featured: false,
  },
  {
    value: "500+",
    label: "Service Providers",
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
              <span className="grid h-4 w-4 shrink-0 place-items-center rounded bg-[#036246] text-[10px] font-black text-white">
                e
              </span>
            )}
            <p className="text-[13px] font-semibold text-[#111827]">Our Impact</p>
          </div>

          <h2 className="font-jakarta text-3xl font-bold leading-tight tracking-[-0.02em] text-[#111827] sm:text-4xl lg:text-[42px]">
            Connecting Communities
          </h2>

          <div className="mt-8 grid grid-cols-1 items-start gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {impactStats.map((item) =>
              item.featured ? (
                <article
                  key={item.label}
                  className="relative flex min-h-[184px] flex-col justify-between overflow-hidden rounded-[14px] bg-[#036246] p-6 text-white shadow-[0_14px_30px_rgba(3,98,70,0.18)]"
                >
                  <GreenSpiralOverlay />
                  <div className="relative z-10">
                    <p className="font-jakarta text-3xl font-bold leading-none tracking-tight text-white sm:text-[36px]">
                      {item.value}
                    </p>
                    <p className="mt-2.5 text-[12.5px] font-medium text-white/85">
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
                  <p className="font-jakarta text-3xl font-bold leading-none tracking-tight text-[#111827] sm:text-[36px]">
                    {item.value}
                  </p>
                  <p className="mt-2.5 text-[12.5px] font-medium text-[#4B5563]">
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
