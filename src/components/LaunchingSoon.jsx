import { useState } from "react";
import { ArrowRight } from "lucide-react";
import launchImage from "../assets/launch.png";

const instantFeatures = [
  "ASAP only",
  "50% advance, 50% after arrival",
  "Tracked arrival",
];

function DoorwayImage({ src, alt }) {
  const [imageFailed, setImageFailed] = useState(false);

  if (!src || imageFailed) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#E8DFD5] via-[#F3E9D9] to-[#E5D7C4] px-8 text-center">
        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#006B4B] text-2xl font-black text-white">
          e
        </span>
        <p className="text-sm font-semibold text-[#004D36]">
          Instant service at your door
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setImageFailed(true)}
      className="h-full w-full object-cover object-center"
    />
  );
}

export default function LaunchingSoon({
  exploreHref = "#services",
  imageSrc = launchImage,
}) {
  return (
    <section id="launching-soon" className="w-full bg-white pb-6 pt-12 lg:pb-8 lg:pt-16">
      <div className="mx-auto flex min-h-[640px] w-full max-w-[1440px] items-center px-6 sm:px-12 lg:min-h-0 lg:px-24">
        <div className="relative mx-auto w-full max-w-[1160px] overflow-hidden rounded-[28px] bg-gradient-to-r from-[#F9DC5C] via-[#F7CE38] to-[#F3C11A] px-8 py-10 shadow-sm sm:px-12 lg:px-16 lg:py-12">
          {/* Soft decorative arcs on the right side */}
          <svg
            className="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-35"
            viewBox="0 0 1160 520"
            preserveAspectRatio="xMidYMid slice"
            fill="none"
            aria-hidden="true"
          >
            <g stroke="#C8940B" strokeWidth="1.4">
              <path d="M690 520C790 430 870 320 905 185" />
              <path d="M735 520C845 430 943 315 987 168" />
              <path d="M780 520C900 430 1018 312 1070 152" />
              <path d="M825 520C958 430 1092 310 1152 138" />
              <path d="M870 520C1012 430 1164 308 1235 125" />
            </g>
            <g stroke="#D9A600" strokeWidth="1">
              <circle cx="1040" cy="60" r="150" />
              <circle cx="1040" cy="60" r="210" />
              <circle cx="1040" cy="60" r="272" />
              <circle cx="1040" cy="60" r="338" />
            </g>
          </svg>

          <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left: copy, feature pills, CTA */}
            <div className="flex flex-col items-start lg:col-span-7">
              <span className="mb-4 inline-flex items-center rounded-full border border-[#E5B817]/30 bg-[#FFF5C0]/80 px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-[#4A3B00]">
                LAUNCHING IN SOON
              </span>

              <h2 className="mb-3.5 text-[34px] font-bold leading-[1.12] tracking-[-0.02em] text-[#111827] sm:text-[42px] lg:text-[46px]">
                Need it now?
              </h2>

              <p className="mb-6 max-w-[440px] text-[14px] leading-[1.55] text-[#292524] sm:text-[15px]">
                A verified professional allocated in minutes no choosing, no
                waiting for a slot.
              </p>

              <div className="mb-8 flex flex-wrap items-center gap-2.5">
                {instantFeatures.map((feature) => (
                  <span
                    key={feature}
                    className="rounded-lg bg-[#FFF6C8]/85 px-3.5 py-1.5 text-[12px] font-semibold text-[#1F2937] shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
                  >
                    {feature}
                  </span>
                ))}
              </div>

              <a
                href={exploreHref}
                className="inline-flex items-center gap-3 rounded-full bg-[#111827] py-2.5 pl-5 pr-2.5 text-[13px] font-semibold text-white shadow-md transition hover:bg-black active:scale-[0.98] sm:text-[14px]"
              >
                Explore Instant Services
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#111827]">
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </a>
            </div>

            {/* Right: doorway photo */}
            <div className="flex justify-center lg:col-span-5 lg:justify-end">
              <div className="aspect-[1/1.02] w-full max-w-[390px] overflow-hidden rounded-[22px] bg-[#E8DFD5] shadow-[0_16px_36px_rgba(0,0,0,0.14)]">
                <DoorwayImage
                  src={imageSrc}
                  alt="A homeowner in a yellow saree welcoming an Ecohomely technician at her doorway"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
