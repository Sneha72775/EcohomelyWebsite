import { Link } from "react-router-dom";
import SectionFrame from "../SectionFrame";
import HeroPatternOverlay from "../HeroPatternOverlay";

export default function DisclaimerHero() {
  return (
    <SectionFrame>
      <section className="mx-auto w-full max-w-[1440px] px-4 py-4 sm:px-8 sm:py-5 lg:px-14">
        <div
          className="relative flex flex-col items-center justify-center overflow-hidden rounded-[22px] px-6 py-14 text-center text-white shadow-sm sm:px-10 sm:py-20 lg:rounded-[28px]"
          style={{
            backgroundColor: "#045D43",
            backgroundImage: `
              radial-gradient(ellipse 56% 64% at 50% 52%, rgba(196, 214, 58, 0.44) 0%, rgba(105, 168, 56, 0.24) 42%, rgba(4, 93, 67, 0) 76%),
              linear-gradient(135deg, #034E38 0%, #05694B 52%, #024430 100%)
            `,
          }}
        >
          <HeroPatternOverlay />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 50% 54%, rgba(255, 246, 41, 0.18) 0%, rgba(255, 246, 41, 0) 62%)",
            }}
          />

          <div className="relative z-10 mx-auto flex max-w-[760px] flex-col items-center">
            <p className="mb-3 text-[11px] font-medium tracking-wide text-white/90 sm:text-xs">
              <Link to="/" className="transition-colors hover:text-white">
                Home
              </Link>{" "}
              <span className="mx-1.5 font-semibold text-[#E8D848]">//</span>{" "}
              DISCLAIMER
            </p>

            <h1 className="text-3xl font-extrabold uppercase leading-[1.14] tracking-tight text-white sm:text-[42px] md:text-[46px]">
              DISCLAIMER
            </h1>

            <p className="mx-auto mt-3.5 max-w-md text-xs font-normal leading-relaxed text-white/90 sm:text-[13px]">
              Understand what Ecohomely does, what we don&apos;t, and how to use
              the platform safely.
            </p>
          </div>
        </div>
      </section>
    </SectionFrame>
  );
}
