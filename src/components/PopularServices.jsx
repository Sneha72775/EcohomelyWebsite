import ecohomelyIcon from "../assets/Eco.png";
import electricianImg from "../assets/IMG1.png";
import plumberImg from "../assets/IMG2.png";
import acRepairImg from "../assets/IMG6.png";
import cleaningImg from "../assets/IMG3.png";
import carpenterImg from "../assets/IMG4.png";
import painterImg from "../assets/IMG5.png";
import applianceRepairImg from "../assets/IMG.png";

const services = [
  {
    id: "electrician",
    title: "Electrician",
    description: "Wiring, fans, switches & MCB repairs",
    image: electricianImg,
    alt: "Electrician repairing a ceiling fan motor",
    popular: false,
  },
  {
    id: "plumber",
    title: "Plumber",
    description: "Leaks, fittings, blockages & bathroom care",
    image: plumberImg,
    alt: "Plumber fixing pipes under a sink",
    popular: true,
  },
  {
    id: "ac-repair",
    title: "AC Repair",
    description: "Service, gas refill, install & uninstall",
    image: acRepairImg,
    alt: "Technician servicing a wall air conditioner",
    popular: false,
  },
  {
    id: "cleaning",
    title: "Cleaning",
    description: "Deep home cleaning & kitchen care",
    image: cleaningImg,
    alt: "Cleaner wiping a table in a living room",
    popular: true,
  },
  {
    id: "carpenter",
    title: "Carpenter",
    description: "Furniture repair, doors & fittings",
    image: carpenterImg,
    alt: "Carpenter working with wood tools",
    popular: false,
  },
  {
    id: "painter",
    title: "Painter",
    description: "Interior & exterior home painting",
    image: painterImg,
    alt: "Painter rolling paint onto a wall",
    popular: true,
  },
  {
    id: "appliance-repair",
    title: "Appliance Repair",
    description: "Fridge, washing machine, TV & more",
    image: applianceRepairImg,
    alt: "Technician repairing a home appliance",
    popular: false,
  },
];

function ArrowBadge() {
  return (
    <span
      aria-hidden="true"
      className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#111827] text-white"
    >
      <svg
        viewBox="0 0 24 24"
        className="h-3 w-3"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </span>
  );
}

export default function PopularServices({
  onServiceClick,
  onViewAllClick,
  onExploreAllClick,
}) {
  const handleAction = (callback, payload) => (event) => {
    if (!callback) return;
    event.preventDefault();
    callback(payload);
  };

  return (
    <section id="services" className="w-full bg-white py-14 lg:py-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-14">
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-3 inline-flex items-center gap-2">
              <img
                src={ecohomelyIcon}
                alt=""
                aria-hidden="true"
                className="h-[18px] w-auto shrink-0 object-contain"
              />
              <span className="text-sm font-medium text-[#111827]">
                Popular Services
              </span>
            </div>

            <h2 className="font-['Plus_Jakarta_Sans'] font-bold text-3xl sm:text-4xl lg:text-[44px] leading-tight lg:leading-[48px] tracking-tight text-[#111827] max-w-[380px]">
              Everything your home needs
            </h2>
          </div>

          <div className="flex flex-col items-start md:items-start gap-3 max-w-[300px]">
            <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed">
              The services Visakhapatnam asks for most and 30+ more waiting in
              the app.
            </p>

            <button
              type="button"
              onClick={handleAction(onViewAllClick, "all")}
              className="bg-gradient-to-b from-[#FDD835] to-[#FBC02D] hover:brightness-95 text-[#111827] font-semibold text-xs sm:text-sm px-4 py-2.5 rounded-full inline-flex items-center gap-2 shadow-sm transition-all cursor-pointer"
            >
              <span>View All Services</span>
              <ArrowBadge />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((service) => (
            <article
              key={service.id}
              className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-[16px] p-3.5 flex flex-col justify-between hover:shadow-md transition-shadow"
            >
              <div>
                <div className="w-full h-[145px] rounded-[12px] overflow-hidden mb-3.5 bg-gray-100">
                  <img
                    src={service.image}
                    alt={service.alt}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold text-base text-[#111827]">
                    {service.title}
                  </h3>
                  {service.popular && (
                    <span className="bg-[#FEF3C7] text-[#92400E] text-[10px] font-semibold px-2 py-0.5 rounded-full">
                      Popular
                    </span>
                  )}
                </div>

                <p className="text-xs text-[#6B7280] leading-relaxed mb-4">
                  {service.description}
                </p>
              </div>

              <button
                type="button"
                onClick={handleAction(onServiceClick, service)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#111827] hover:text-[#036246] transition-colors cursor-pointer"
              >
                <span>Open in app</span>
                <span aria-hidden="true" className="text-sm leading-none">
                  →
                </span>
              </button>
            </article>
          ))}

          <article className="bg-gradient-to-br from-[#036246] via-[#0B7A53] to-[#139664] rounded-[16px] p-6 flex flex-col items-center justify-center text-center text-white relative overflow-hidden">
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
            >
              <defs>
                <pattern
                  id="services-diagonal-grid"
                  width="24"
                  height="24"
                  patternUnits="userSpaceOnUse"
                  patternTransform="rotate(45)"
                >
                  <path
                    d="M0 0H24M0 0V24"
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="1"
                    strokeOpacity="0.45"
                  />
                </pattern>
              </defs>
              <rect
                width="100%"
                height="100%"
                fill="url(#services-diagonal-grid)"
              />
            </svg>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-white/10 blur-2xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-8 -left-8 h-28 w-28 rounded-full bg-[#FDD835]/20 blur-2xl"
            />

            <div className="relative z-10 flex flex-col items-center">
              <p className="font-['Plus_Jakarta_Sans'] font-extrabold text-4xl sm:text-5xl leading-none mb-2">
                30+
              </p>
              <h3 className="font-semibold text-base sm:text-lg leading-snug mb-2">
                Services in one App
              </h3>
              <p className="text-xs text-white/85 leading-relaxed max-w-[210px] mb-5">
                From everyday fixes to deep cleaning, all verified and ready
                when you are.
              </p>

              <button
                type="button"
                onClick={handleAction(onExploreAllClick, "all")}
                className="bg-gradient-to-b from-[#FDD835] to-[#FBC02D] hover:brightness-95 text-[#111827] font-semibold text-xs sm:text-sm px-4 py-2.5 rounded-full inline-flex items-center gap-2 shadow-sm transition-all cursor-pointer"
              >
                <span>Explore All</span>
                <ArrowBadge />
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
