import ecohomelyIcon from "../assets/Eco.png";
import howItWorksTeamImg from "../assets/HowItworks.png";
import pattern2Svg from "../assets/Pattent2.svg";

const stepsData = [
  {
    number: "01",
    title: "Choose a Service",
    description: "Open the app and pick what your home needs.",
    cardClassName:
      "rounded-tl-[16px] rounded-tr-[16px] rounded-bl-[16px] rounded-br-[16px] sm:rounded-tr-none sm:rounded-bl-none sm:rounded-br-none border-[0.5px] border-[#E6E6E6] bg-[#036246] text-white",
    numberClassName: "text-white/90",
    descriptionClassName: "text-white/85",
  },
  {
    number: "02",
    title: "View Professionals",
    description: "Compare verified profiles, experience and reviews.",
    cardClassName:
      "rounded-[16px] sm:rounded-tl-none sm:rounded-bl-none sm:rounded-br-none border-[1.5px] border-[#E6E6E6] bg-white text-[#111827]",
    numberClassName: "font-semibold text-[#6B7280]",
    descriptionClassName: "text-[#6B7280]",
  },
  {
    number: "03",
    title: "Chat or Call",
    description: "Talk directly in the app your number stays private.",
    cardClassName:
      "rounded-[16px] sm:rounded-tr-none sm:rounded-tl-none sm:rounded-br-none border-[1.5px] border-[#E6E6E6] bg-white text-[#111827]",
    numberClassName: "font-semibold text-[#6B7280]",
    descriptionClassName: "text-[#6B7280]",
  },
  {
    number: "04",
    title: "Get it done & Rate",
    description: "The work gets done, and your rating helps the next family.",
    cardClassName:
      "rounded-[16px] sm:rounded-tl-none sm:rounded-tr-none sm:rounded-bl-none border-[1.5px] border-[#E6E6E6] bg-white text-[#111827]",
    numberClassName: "font-semibold text-[#6B7280]",
    descriptionClassName: "text-[#6B7280]",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative w-full bg-white py-14 lg:py-20"
    >
      <div className="relative z-10 mx-auto w-full max-w-[1192px] rounded-[10px] bg-[linear-gradient(180deg,#FFFFFF_0%,#F4F9F6_100%)] px-4 py-10 sm:px-8 lg:px-14 lg:py-14 min-[1440px]:h-[662px]">
        <div className="flex h-full flex-col gap-10 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
          {/* Left: eyebrow, title, supporting copy and team photo */}
          <div className="flex max-w-full flex-col">
            <div className="inline-flex h-[31px] w-[161px] items-center gap-[8px] opacity-100">
              <img
                src={ecohomelyIcon}
                alt=""
                className="site-logo object-contain"
                aria-hidden="true"
              />
              <span className="text-sm font-medium text-[#111827]">
                How it Works
              </span>
            </div>

            <h2 className="font-jakarta mt-4 max-w-full text-3xl font-bold leading-tight tracking-[-0.02em] text-[#111827] opacity-100 sm:text-4xl lg:min-h-[96px] lg:w-[401px] lg:text-[44px] lg:leading-[48px]">
              From search to done in four steps
            </h2>

            <div className="mt-6 flex max-w-full flex-col gap-[24px] opacity-100 lg:mt-10 lg:h-[317px] lg:w-[340px]">
              <p className="max-w-[340px] text-xs leading-relaxed text-[#4B5563] sm:text-sm">
                Our approach is simple, guided by strategy, and focused on
                achieving results that truly matter.
              </p>

              <div className="min-h-0 flex-1 overflow-hidden rounded-[16px] bg-[#F3F4F6]">
                <img
                  src={howItWorksTeamImg}
                  alt="The Ecohomely team"
                  className="h-[220px] w-full object-cover sm:h-[240px] lg:h-full"
                  loading="lazy"
                />
              </div>
            </div>
          </div>

          {/* Right: 2x2 process steps grid, bottom-aligned with the team photo */}
          <div className="w-full max-w-full opacity-100 lg:min-h-[402px] lg:w-[639px] lg:max-w-full lg:shrink">
            <div className="flex w-full max-w-full flex-col gap-4 sm:h-[404px] sm:gap-0">
              <div className="flex w-full max-w-full flex-col gap-4 opacity-100 sm:h-[202px] sm:flex-row sm:gap-0">
                {stepsData.slice(0, 2).map((step) => (
                  <article
                    key={step.number}
                    className={`group relative flex min-h-[180px] w-full max-w-full flex-col justify-between overflow-hidden p-[24px] opacity-100 transition-all duration-300 sm:h-[202px] sm:w-1/2 xl:w-[320px] ${step.cardClassName}`}
                  >
                    {step.number === "01" && (
                      <img
                        src={pattern2Svg}
                        alt=""
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    )}
                    <div className="relative z-10 flex items-start justify-between gap-3">
                      <h3 className="text-base font-semibold leading-snug sm:text-lg">
                        {step.title}
                      </h3>
                      <span
                        className={`shrink-0 text-base font-bold sm:text-lg ${step.numberClassName}`}
                      >
                        {step.number}
                      </span>
                    </div>

                    <p
                      className={`relative z-10 mt-6 max-w-[240px] text-xs leading-relaxed sm:text-sm ${step.descriptionClassName}`}
                    >
                      {step.description}
                    </p>
                  </article>
                ))}
              </div>

              <div className="flex w-full max-w-full flex-col gap-4 opacity-100 sm:h-[202px] sm:flex-row sm:gap-0">
                {stepsData.slice(2, 4).map((step) => (
                  <article
                    key={step.number}
                    className={`relative flex min-h-[180px] w-full max-w-full flex-col justify-between overflow-hidden p-[24px] opacity-100 transition-all duration-200 sm:h-[202px] sm:w-1/2 xl:w-[320px] ${step.cardClassName}`}
                  >
                    <div className="relative z-10 flex items-start justify-between gap-3">
                      <h3 className="text-base font-semibold leading-snug sm:text-lg">
                        {step.title}
                      </h3>
                      <span
                        className={`shrink-0 text-base font-bold sm:text-lg ${step.numberClassName}`}
                      >
                        {step.number}
                      </span>
                    </div>

                    <p
                      className={`relative z-10 mt-6 max-w-[240px] text-xs leading-relaxed sm:text-sm ${step.descriptionClassName}`}
                    >
                      {step.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}