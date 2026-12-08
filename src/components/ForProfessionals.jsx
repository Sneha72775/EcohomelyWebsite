import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import ecohomelyIcon from "../assets/Eco.png";
import professionalPortrait from "../assets/ecoprofessional.png";
import patternSvg from "../assets/pattent3.svg"; // <-- Update filename if needed (e.g., pattern2.svg)

const professionalBenefits = [
  "Your own profile skills, experience and photos",
  "Choose when you are available",
  "Talk to customers directly in the app",
  "Build your name through customer reviews",
];

function PortraitImage({ src, alt }) {
  const [imageFailed, setImageFailed] = useState(false);

  if (!src || imageFailed) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#E7DDD3] via-[#DCE9DF] to-[#C9DED1] px-8 text-center">
        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#006B4B] text-2xl font-black text-white">
          e
        </span>
        <p className="text-sm font-semibold text-[#004D36]">
          Ecohomely Professional
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setImageFailed(true)}
      className="h-full w-full object-cover object-top"
    />
  );
}

export default function ForProfessionals({
  joinHref = "#download-app",
  portraitSrc = professionalPortrait,
  iconSrc = ecohomelyIcon,
}) {
  const [iconFailed, setIconFailed] = useState(false);

  return (
    <section id="for-professionals" className="w-full bg-white py-16">
      <div className="mx-auto flex min-h-[752px] w-full max-w-[1440px] items-center px-6 sm:px-12 lg:min-h-0 lg:px-24">
        <div className="mx-auto grid w-full max-w-[1160px] grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: copy, benefits, CTA */}
          <div className="flex flex-col items-start lg:col-span-6">
            <div className="mb-3 flex items-center gap-2">
              {!iconFailed && iconSrc ? (
                <img
                  src={iconSrc}
                  alt=""
                  aria-hidden="true"
                  onError={() => setIconFailed(true)}
                  className="site-logo object-contain"
                />
              ) : (
                <span className="grid h-4 w-4 shrink-0 place-items-center rounded bg-[#006B4B] text-[10px] font-black text-white">
                  e
                </span>
              )}
              <p className="text-[13px] font-semibold text-[#111827]">
                For Professionals
              </p>
            </div>

            <h2 className="mb-4 text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#111827] sm:text-[42px] lg:text-[44px]">
              <span className="block">Your skills deserve</span>
              <span className="block">more opportunities</span>
            </h2>

            <p className="mb-6 max-w-[440px] text-[14px] leading-[1.6] text-[#4B5563] sm:text-[15px]">
              Create your profile, show your skills, and get discovered by
              customers near you.
            </p>

            <ul className="mb-8 flex flex-col gap-3.5">
              {professionalBenefits.map((benefit) => (
                <li key={benefit} className="flex items-center gap-3">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#006B4B] text-white">
                    <Check className="h-3 w-3 stroke-[3]" />
                  </span>
                  <span className="text-[14px] font-medium text-[#1F2937]">
                    {benefit}
                  </span>
                </li>
              ))}
            </ul>

            <a
              href={joinHref}
              className="inline-flex items-center gap-3 rounded-full border border-[#E5B817] bg-gradient-to-r from-[#F6D343] to-[#F0C01A] py-2.5 pl-5 pr-2.5 text-[14px] font-semibold text-[#111827] shadow-sm transition hover:brightness-95 active:scale-[0.98]"
            >
              Join as a Professional
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#111827] text-white">
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </a>
          </div>

          {/* Right: portrait with overlapping stat card */}
          <div className="relative flex justify-center lg:col-span-6 lg:justify-end">
            <div className="relative w-full max-w-[460px]">
              <div className="aspect-[4/4.3] w-full overflow-hidden rounded-[24px] bg-[#E7DDD3] shadow-sm">
                <PortraitImage
                  src={portraitSrc}
                  alt="Smiling Ecohomely professional in a green collared shirt"
                />
              </div>

              <div className="group relative z-10 mt-4 w-full overflow-hidden rounded-[20px] bg-gradient-to-br from-[#036246] to-[#004D36] px-6 py-7 text-center text-white shadow-[0_20px_40px_rgba(0,77,54,0.22)] transition-transform duration-300 hover:-translate-y-0.5 sm:absolute sm:-bottom-8 sm:-left-12 sm:mt-0 sm:w-[235px]">
                <img
                  src={patternSvg}
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,#34D399,transparent_70%)] opacity-15" />
                <div className="relative z-10">
                  <p className="mb-2 text-[36px] font-extrabold leading-none tracking-tight text-white sm:text-[40px]">
                    30+
                  </p>
                  <p className="mb-1.5 text-[13px] font-bold text-white">
                    Get Discovered Near You
                  </p>
                  <p className="text-[11px] leading-[1.45] text-white/80">
                    Customers in your local area can find you in the app.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}