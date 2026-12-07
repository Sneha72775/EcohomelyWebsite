import { useState } from "react";
import { Check } from "lucide-react";
import ecohomelyIcon from "../../assets/Eco.png";
import valuesBannerImg from "../../assets/about-values-bg.jpg";

const values = [
  {
    title: "Trust",
    subtitle: "Verified, reliable service",
  },
  {
    title: "Transparency",
    subtitle: "Honest, clear pricing",
  },
  {
    title: "Convenience",
    subtitle: "Easy to book",
  },
  {
    title: "Innovation",
    subtitle: "Smart local tools",
  },
  {
    title: "Accessibility",
    subtitle: "For every home",
  },
  {
    title: "Improvement",
    subtitle: "Always learning",
  },
];

export default function AboutValuesSection({
  iconSrc = ecohomelyIcon,
  backgroundSrc = valuesBannerImg,
}) {
  const [iconFailed, setIconFailed] = useState(false);

  return (
    <section className="w-full bg-white py-10 lg:py-16">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-14">
        <div className="relative mx-auto flex min-h-[460px] w-full max-w-[1160px] flex-col justify-between overflow-hidden rounded-[20px] bg-[#1F2937] p-6 shadow-sm sm:p-8 lg:min-h-[490px] lg:p-10">
          {/* Background Photo */}
          <img
            src={backgroundSrc}
            alt="Smiling homeowner talking with an Ecohomely service professional outdoors"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover object-[center_28%]"
          />

          {/* Subtle gradient overlay for crisp text contrast */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/45 via-black/10 to-black/35"
          />

          {/* Header */}
          <div className="relative z-10">
            <div className="mb-2.5 flex items-center gap-2">
              {!iconFailed && iconSrc ? (
                <img
                  src={iconSrc}
                  alt=""
                  aria-hidden="true"
                  onError={() => setIconFailed(true)}
                  className="h-4 w-4 shrink-0 object-contain brightness-0 invert"
                />
              ) : (
                <span className="grid h-4 w-4 shrink-0 place-items-center rounded bg-white text-[10px] font-black text-[#036246]">
                  e
                </span>
              )}
              <p className="text-[13px] font-semibold text-white">Our Values</p>
            </div>

            <h2 className="font-jakarta text-3xl font-bold leading-tight tracking-[-0.02em] text-white sm:text-4xl lg:text-[42px]">
              What we stand on
            </h2>
          </div>

          {/* 6 Frosted Value Cards */}
          <div className="relative z-10 mt-20 grid grid-cols-2 gap-3 sm:mt-24 sm:grid-cols-3 lg:mt-28 lg:grid-cols-6">
            {values.map((value) => (
              <article
                key={value.title}
                className="flex min-h-[124px] flex-col justify-between rounded-[12px] border border-white/40 bg-white/75 p-4 shadow-sm backdrop-blur-md transition hover:bg-white/85"
              >
                <span
                  aria-hidden="true"
                  className="flex h-6 w-6 items-center justify-center rounded-full bg-[#036246] text-white shadow-xs"
                >
                  <Check className="h-3.5 w-3.5 stroke-[3]" />
                </span>

                <div className="mt-6">
                  <h3 className="font-jakarta text-[14px] font-bold leading-tight text-[#111827]">
                    {value.title}
                  </h3>
                  <p className="mt-1 text-[11px] font-medium leading-snug text-[#374151]">
                    {value.subtitle}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
