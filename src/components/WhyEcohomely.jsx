import ecohomelyIcon from "../assets/Eco.png";
import whyEcohomelyImg from "../assets/whyecohomely.png";

const trustPoints = [
  {
    number: "01",
    title: "Verified Professionals",
    description:
      "Every professional's identity is checked before they are listed on Ecohomely.",
  },
  {
    number: "02",
    title: "Your number Stays Private",
    description:
      "Chat and call inside the app — your personal number is never shared.",
  },
  {
    number: "03",
    title: "You Choose",
    description:
      "Compare profiles, experience and reviews, then pick the professional you like.",
  },
  {
    number: "04",
    title: "Ratings & Reviews",
    description:
      "Real feedback from real customers helps you decide with full confidence.",
  },
  {
    number: "05",
    title: "30+ Services in one App",
    description:
      "Repairs, cleaning, painting, shifting and more — one app for the whole home.",
  },
  {
    number: "06",
    title: "Help When you need it",
    description:
      "Questions or a problem with a booking? Quick support by email or WhatsApp.",
  },
];

export default function WhyEcohomely() {
  return (
    <section id="trust-safety" className="w-full bg-white py-14 lg:py-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-14">
        <div className="mx-auto max-w-[1192px] rounded-[10px] border border-[#F1F1F1] bg-white p-6 shadow-sm sm:p-10 lg:min-h-[848px] lg:p-12">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: heading and tall photo */}
            <div className="flex flex-col justify-between gap-8 lg:col-span-5">
              <div>
                <div className="mb-3 inline-flex items-center gap-2">
                  <img
                    src={ecohomelyIcon}
                    alt=""
                    aria-hidden="true"
                    className="h-[18px] w-auto shrink-0 object-contain"
                  />
                  <span className="text-sm font-medium text-[#111827]">
                    Why Ecohomely
                  </span>
                </div>

                <h2 className="max-w-[340px] font-jakarta text-3xl font-bold leading-tight tracking-tight text-[#111827] sm:text-4xl lg:text-[42px] lg:leading-[48px]">
                  A safer way to hire help for your home
                </h2>
              </div>

              <div className="h-[340px] w-full max-w-[360px] overflow-hidden rounded-[16px] bg-gray-100 shadow-sm sm:h-[400px]">
                <img
                  src={whyEcohomelyImg}
                  alt="An Ecohomely verified professional at work in a customer's home"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {/* Right: alternating center-line timeline */}
            <div className="relative lg:col-span-7">
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-[18px] top-0 w-[1.5px] -translate-x-1/2 bg-[#E5E7EB] md:left-1/2"
              />

              <ol className="relative flex h-full flex-col justify-between gap-8 md:gap-10">
                {trustPoints.map((point, index) => {
                  const textOnRight = index % 2 === 0;

                  return (
                    <li
                      key={point.number}
                      className="relative grid grid-cols-[36px_minmax(0,1fr)] items-start gap-x-4 md:grid-cols-[minmax(0,1fr)_36px_minmax(0,1fr)] md:gap-x-6"
                    >
                      <span
                        aria-hidden="true"
                        className="relative z-10 col-start-1 row-start-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#036246] text-xs font-bold leading-none text-white md:col-start-2 md:justify-self-center"
                      >
                        {point.number}
                      </span>

                      <div
                        className={`col-start-2 row-start-1 min-w-0 ${
                          textOnRight
                            ? "text-left md:col-start-3"
                            : "text-left md:col-start-1 md:text-right"
                        }`}
                      >
                        <h3 className="text-base font-semibold text-[#111827] sm:text-lg">
                          {point.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-[#6B7280] sm:text-sm">
                          {point.description}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
