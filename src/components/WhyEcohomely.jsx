import ecohomelyIcon from "../assets/Eco.png";
import whyEcohomelyImg from "../assets/whyecohomely.png";

// side: which side of the timeline the text sits on (desktop). On mobile all text is on the right.
const trustPoints = [
  {
    number: "01",
    title: "Verified Professionals",
    description:
      "Every professional's details are checked before they are listed on Ecohomely.",
    side: "right",
  },
  {
    number: "02",
    title: "Your number Stays Private",
    description:
      "Chat and call inside the app — your personal number is never shared.",
    side: "left",
  },
  {
    number: "03",
    title: "You Choose",
    description:
      "Compare profiles, experience and reviews, then pick the professional you like.",
    side: "right",
  },
  {
    number: null,
    title: "Ratings & Reviews",
    description:
      "Real feedback from real customers helps you decide with confidence.",
    side: "left",
  },
  {
    number: null,
    title: "30+ Services in one App",
    description:
      "Repairs, cleaning, painting, tutoring and more — one app for the whole home.",
    side: "right",
  },
  {
    number: null,
    title: "Help When you need it",
    description:
      "Questions or a problem with a booking? Reach support by email or WhatsApp.",
    side: "left",
  },
];

// Tailwind needs full class names, so desktop rows are listed literally.
const ROW = [
  "lg:row-start-1",
  "lg:row-start-2",
  "lg:row-start-3",
  "lg:row-start-4",
  "lg:row-start-5",
  "lg:row-start-6",
];

// Green dashed line segment (half a row), used to join 01 → 02 → 03.
function Dash({ position }) {
  return (
    <span
      aria-hidden="true"
      className={`absolute left-1/2 h-1/2 w-[2px] -translate-x-1/2 bg-[linear-gradient(#036246_55%,transparent_0)] bg-[length:2px_10px] ${
        position === "top" ? "top-0" : "bottom-0"
      }`}
    />
  );
}

export default function WhyEcohomely() {
  return (
    <section id="trust-safety" className="w-full bg-white py-14 lg:py-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-14">
        <div className="mx-auto grid max-w-[1240px] grid-cols-[48px_minmax(0,1fr)] gap-x-4 lg:grid-cols-[minmax(0,370fr)_minmax(0,340fr)_48px_minmax(0,320fr)] lg:grid-rows-[repeat(6,minmax(140px,auto))] lg:gap-x-10">
          {/* Heading — top left */}
          <div className="col-span-2 mb-8 lg:col-span-1 lg:col-start-1 lg:row-span-3 lg:row-start-1 lg:mb-0 lg:pt-4">
            <div className="mb-4 inline-flex items-center gap-2">
              <img
                src={ecohomelyIcon}
                alt=""
                aria-hidden="true"
                className="site-logo object-contain"
              />
              <span className="text-base font-medium text-[#111827] sm:text-lg">
                Why Ecohomely
              </span>
            </div>

            <h2 className="max-w-[420px] lg:max-w-[400px] font-jakarta text-[34px] font-bold leading-[1.15] tracking-tight text-[#111827] sm:text-[42px] lg:text-[48px] lg:leading-[1.1]">
              A safer way to hire help for your home
            </h2>
          </div>

          {/* Photo — bottom left */}
          <div className="col-span-2 mb-10 lg:col-span-1 lg:col-start-1 lg:row-span-3 lg:row-start-4 lg:mb-0 lg:self-end">
            <div className="h-[340px] w-full max-w-[370px] overflow-hidden rounded-[12px] bg-gray-100 sm:h-[404px]">
              <img
                src={whyEcohomelyImg}
                alt="An Ecohomely verified professional arriving at a customer's home"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Timeline */}
          {trustPoints.map((point, index) => {
            const prev = trustPoints[index - 1];
            const next = trustPoints[index + 1];
            const lineAbove = point.number && prev?.number;
            const lineBelow = point.number && next?.number;
            const onLeft = point.side === "left";

            return [
              // Badge / dot column
              <div
                key={`${point.title}-marker`}
                aria-hidden="true"
                className={`relative flex items-center justify-center lg:col-start-3 ${ROW[index]}`}
              >
                {lineAbove && <Dash position="top" />}
                {lineBelow && <Dash position="bottom" />}

                {point.number ? (
                  <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-[#036246] text-lg font-semibold leading-none text-white">
                    {point.number}
                  </span>
                ) : (
                  <span className="relative z-10 h-4 w-4 rounded-full bg-[#C4C9D1]" />
                )}
              </div>,

              // Text column
              <div
                key={`${point.title}-text`}
                className={`flex min-w-0 flex-col justify-center py-4 lg:py-0 ${ROW[index]} ${
                  onLeft
                    ? "lg:col-start-2 lg:items-end lg:text-right"
                    : "lg:col-start-4"
                }`}
              >
                <div className="max-w-[320px]">
                  <h3 className="text-xl font-medium leading-tight text-[#1F2937] lg:text-2xl">
                    {point.title}
                  </h3>
                  <p className="mt-2 text-sm leading-[1.6] text-[#6B7280] lg:text-base">
                    {point.description}
                  </p>
                </div>
              </div>,
            ];
          })}
        </div>
      </div>
    </section>
  );
}
