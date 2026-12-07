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
    <section
      id="launching-soon"
      className="w-full bg-[#F7F8F7] py-10 sm:py-12 lg:py-16"
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-14">
        <div className="mx-auto w-full max-w-[1192px] rounded-[24px] border border-[#ECEAE3] bg-white p-3 shadow-[0_1px_2px_rgba(17,24,39,0.04)] sm:p-4">
          <div className="relative overflow-hidden rounded-[22px] bg-gradient-to-r from-[#F9DC5C] via-[#F7CF35] to-[#F2BF18] px-6 py-8 sm:px-10 sm:py-10 lg:px-14 lg:py-12">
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
                <span className="mb-5 inline-flex items-center rounded-full border border-[#E8C95A]/60 bg-[#FFF4B8]/85 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.08em] text-[#5A4300] shadow-[0_1px_1px_rgba(0,0,0,0.03)]">
                  LAUNCHING IN SOON
                </span>

                <h2 className="mb-4 text-[36px] font-bold leading-[1.1] tracking-[-0.02em] text-[#111827] sm:text-[44px] lg:text-[52px]">
                  Need it now?
                </h2>

                <p className="mb-7 max-w-[470px] text-[14px] leading-[1.7] text-[#2D2A26] sm:text-[16px]">
                  A verified professional allocated in minutes no choosing, no
                  waiting for a slot.
                </p>

                <div className="mb-9 flex flex-wrap items-center gap-3">
                  {instantFeatures.map((feature) => (
                    <span
                      key={feature}
                      className="rounded-[8px] border border-[#F0D97A]/50 bg-[#FFF6C9]/90 px-4 py-2 text-[13px] font-semibold text-[#1F2937] shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                <a
                  href={exploreHref}
                  className="inline-flex items-center gap-3 rounded-full bg-[#1F1F1F] py-2.5 pl-6 pr-2.5 text-[14px] font-semibold text-white shadow-[0_6px_14px_rgba(0,0,0,0.18)] transition hover:bg-black active:scale-[0.98] sm:text-[15px]"
                >
                  Explore Instant Services
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#111827]">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </a>
              </div>

              {/* Right: doorway photo */}
              <div className="flex justify-center lg:col-span-5 lg:justify-end">
                <div className="aspect-[1/1.02] w-full max-w-[430px] overflow-hidden rounded-[22px] border border-[#E7DCCB] bg-[#E8DFD5] shadow-[0_16px_36px_rgba(0,0,0,0.14)]">
                  <DoorwayImage
                    src={imageSrc}
                    alt="A homeowner in a yellow saree welcoming an Ecohomely technician at her doorway"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
