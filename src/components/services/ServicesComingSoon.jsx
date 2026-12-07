import { useState } from "react";
import ecohomelyIcon from "../../assets/Eco.png";

const instantPills = ["ASAP only", "50% advance, 50% after arrival"];

export default function ServicesComingSoon({ iconSrc = ecohomelyIcon }) {
  const [iconFailed, setIconFailed] = useState(false);

  return (
    <section className="w-full bg-white py-10 lg:py-16">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-14">
        <div className="mx-auto max-w-[1192px]">
          {/* Header row */}
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="mb-2.5 flex items-center gap-2">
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
                <p className="text-[13px] font-semibold text-[#111827]">
                  Coming Soon
                </p>
              </div>

              <h2 className="font-jakarta text-3xl font-bold leading-[1.15] tracking-[-0.02em] text-[#111827] sm:text-4xl lg:text-[42px]">
                <span className="block">More ways</span>
                <span className="block">Ecohomely will help</span>
              </h2>
            </div>

            <p className="max-w-[330px] text-xs leading-relaxed text-[#4B5563] sm:text-[13px]">
              These are being built right now. They show around app launch —
              join the notify list and be first to know.
            </p>
          </div>

          {/* Centered Yellow Instant Services Banner */}
          <div className="relative mt-8 overflow-hidden rounded-[24px] bg-gradient-to-r from-[#F9DC5C] via-[#F7CE38] to-[#F3C11A] px-6 py-12 text-center shadow-sm sm:px-12 lg:py-14">
            {/* Soft concentric arc lines */}
            <svg
              className="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-35"
              viewBox="0 0 1160 360"
              preserveAspectRatio="xMidYMid slice"
              fill="none"
              aria-hidden="true"
            >
              <g stroke="#D9A600" strokeWidth="1.2">
                <circle cx="980" cy="40" r="140" />
                <circle cx="980" cy="40" r="200" />
                <circle cx="980" cy="40" r="265" />
                <circle cx="160" cy="340" r="140" />
                <circle cx="160" cy="340" r="205" />
              </g>
            </svg>

            <div className="relative z-10 mx-auto flex max-w-[520px] flex-col items-center">
              <p className="text-[11px] font-semibold tracking-wide text-[#4A3B00]">
                Launching Soon
              </p>

              <h3 className="font-jakarta mt-2 text-3xl font-bold tracking-[-0.02em] text-[#111827] sm:text-[38px]">
                Instant Services
              </h3>

              <p className="mt-2.5 text-xs leading-relaxed text-[#292524] sm:text-[13.5px]">
                Need it now? A verified professional allocated in minutes — no
                choosing, no waiting for a slot.
              </p>

              <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                {instantPills.map((pill) => (
                  <span
                    key={pill}
                    className="rounded-lg bg-[#FFF6C8]/90 px-3.5 py-1.5 text-[11.5px] font-semibold text-[#1F2937] shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
                  >
                    {pill}
                  </span>
                ))}
              </div>

              <a
                href="#your-needs"
                className="mt-6 inline-flex items-center justify-center rounded-full bg-[#111827] px-6 py-3 text-xs font-semibold text-white shadow-md transition hover:bg-black active:scale-[0.98] sm:text-[13px]"
              >
                Explore Instant Services
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
