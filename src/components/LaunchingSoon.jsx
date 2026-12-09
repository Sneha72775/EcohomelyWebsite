import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import launchImage from "../assets/launch.png";
import looperAsset from "../assets/Looper.svg"; // <-- Update extension/filename if needed (e.g., looper.png or Looper.svg)

const instantFeatures = [
  "ASAP only",
  "50% advance, 50% after arrival",
  "Tracked arrival",
];

function DoorwayImage({ src, alt }) {
  const [imageFailed, setImageFailed] = useState(false);

  if (!src || imageFailed) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#EFE6DA] via-[#F7EFE2] to-[#E5D6C3] px-8 text-center">
        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#006B4B] text-2xl font-black text-white shadow-sm">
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
      className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
    />
  );
}

export default function LaunchingSoon({
  comingSoonHref = "/coming-soon",
  onNavigate,
  imageSrc = launchImage,
}) {
  const handleNavigate = (e) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(comingSoonHref);
    }
  };

  return (
    <section
      id="launching-soon"
      className="w-full bg-white py-10 sm:py-14 lg:py-16"
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      <style>{`
        @keyframes looperFloat {
          0%, 100% {
            transform: rotate(0deg) scale(1);
          }
          50% {
            transform: rotate(3deg) scale(1.03);
          }
        }
        .animate-looper-float {
          animation: looperFloat 9s ease-in-out infinite;
        }
      `}</style>

      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-8 lg:px-12">
        <div className="group relative overflow-hidden rounded-[22px] bg-[#F7CA18] px-6 py-8 shadow-[0_10px_28px_rgba(247,202,24,0.18)] transition-colors duration-500 ease-out hover:bg-[#F5C50A] sm:px-10 sm:py-10 lg:px-14 lg:py-11">
          {/* Top-Right Looper Asset Behind the Image */}
          <img
            src={looperAsset}
            alt=""
            aria-hidden="true"
            className="animate-looper-float pointer-events-none absolute -right-10 -top-12 z-0 h-[240px] w-auto select-none object-contain transition-transform duration-700 ease-out group-hover:scale-105 sm:-right-8 sm:-top-10 sm:h-[290px] lg:h-[320px]"
          />

          <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Content */}
            <div className="flex flex-col items-start lg:col-span-7">
              <span className="mb-4 inline-flex items-center rounded-full bg-[#FCE68A] px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-[#5E4600]">
                LAUNCHING IN SOON
              </span>

              <h2 className="mb-3.5 text-[34px] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#141414] sm:text-[44px] lg:text-[48px]">
                Need it now?
              </h2>

              <p className="mb-6 max-w-[430px] text-[14px] font-medium leading-[1.6] text-[#2A251B] sm:text-[15px]">
                A verified professional allocated in minutes no choosing, no
                waiting for a slot.
              </p>

              {/* Feature Pills */}
              <div className="mb-8 flex flex-wrap items-center gap-2.5">
                {instantFeatures.map((feature) => (
                  <span
                    key={feature}
                    className="rounded-[7px] bg-[#FCE68A] px-3.5 py-2 text-[12px] font-semibold text-[#1A1A1A] transition-colors duration-300 group-hover:bg-[#FDEB9E]"
                  >
                    {feature}
                  </span>
                ))}
              </div>

              {/* CTA Button -> Navigates to Coming Soon page */}
              <Link
                to={comingSoonHref}
                onClick={handleNavigate}
                className="group/btn inline-flex items-center gap-3 rounded-full bg-[#191919] py-2.5 pl-5 pr-2.5 text-[13.5px] font-semibold text-white shadow-[0_6px_14px_rgba(0,0,0,0.14)] transition-all duration-300 hover:bg-black hover:shadow-[0_10px_20px_rgba(0,0,0,0.2)] active:scale-[0.98] sm:text-[14px]"
              >
                <span>Explore Instant Services</span>
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#141414] transition-transform duration-300 group-hover/btn:translate-x-0.5">
                  <ArrowRight className="h-3.5 w-3.5 stroke-[2.5]" />
                </span>
              </Link>
            </div>

            {/* Right Image Card (sits cleanly in front of the looper) */}
            <div className="relative z-10 flex justify-center lg:col-span-5 lg:justify-end">
              <div className="aspect-[1.08/1] w-full max-w-[440px] overflow-hidden rounded-[20px] bg-[#EFE6DA] shadow-[0_12px_28px_rgba(0,0,0,0.14)]">
                <DoorwayImage
                  src={imageSrc}
                  alt="A homeowner welcoming an Ecohomely technician at her doorway"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}