import { Link } from "react-router-dom";
import { Search } from "lucide-react";

const filterCategories = [
  "All services",
  "Repairs",
  "Cleaning",
  "Installation",
  "Painting",
  "Home Care",
  "Learning",
  "Lifestyle",
];

function PatternOverlay() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.16]"
      aria-hidden="true"
    >
      <defs>
        <pattern
          id="services-hero-diagonal-grid"
          width="56"
          height="56"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(35)"
        >
          <path
            d="M0 0H56M0 0V56"
            fill="none"
            stroke="#ffffff"
            strokeWidth="1"
            strokeDasharray="3 7"
          />
        </pattern>
      </defs>
      <rect
        width="100%"
        height="100%"
        fill="url(#services-hero-diagonal-grid)"
      />
    </svg>
  );
}

export default function ServicesHero({
  searchQuery,
  onSearchChange,
  activeFilter,
  onFilterChange,
}) {
  const handleSearchSubmit = (event) => {
    event.preventDefault();
    const firstSection = document.getElementById("services-catalog");
    if (firstSection) {
      firstSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      aria-labelledby="services-hero-heading"
      className="w-full bg-white pt-6 md:pt-8"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-14">
        <div className="relative overflow-hidden rounded-[24px] bg-gradient-to-br from-[#064e36] via-[#036246] to-[#138a4b] px-6 py-12 text-center text-white shadow-sm sm:px-12 sm:py-16 lg:rounded-[28px] lg:py-16">
          <PatternOverlay />

          {/* Subtle top-left depth */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 -top-28 h-72 w-72 rounded-full bg-white/10 blur-3xl"
          />

          {/* Centered warm yellow-green radial glow matching Figma */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-[320px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#A3E635]/20 blur-[90px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[45%] h-48 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FACC15]/15 blur-3xl"
          />

          <div className="relative z-10 mx-auto flex max-w-[854px] flex-col items-center">
            <nav
              aria-label="Breadcrumb"
              className="mb-4 flex items-center justify-center gap-2 text-xs font-medium sm:text-sm"
            >
              <Link
                to="/"
                className="text-white/85 transition-colors hover:text-white"
              >
                Home
              </Link>
              <span aria-hidden="true" className="text-white/60">
                &rsaquo;
              </span>
              <span className="font-semibold text-[#FACC15]">Services</span>
            </nav>

            <h1
              id="services-hero-heading"
              className="font-jakarta inline-block border-b border-white/25 pb-2 text-2xl font-extrabold uppercase leading-[1.15] tracking-[-0.02em] text-white sm:text-4xl lg:text-[44px]"
            >
              ALL 30+ SERVICES, ONE APP
            </h1>

            <p className="mt-3.5 max-w-[540px] text-xs leading-relaxed text-white/85 sm:text-sm">
              Every service has its own space in the Ecohomely app — compare
              professionals and connect directly, available in Visakhapatnam.
            </p>

            {/* Search bar */}
            <form
              onSubmit={handleSearchSubmit}
              className="mt-6 flex w-full max-w-[560px] items-center rounded-full bg-white p-1.5 pl-5 shadow-md"
            >
              <input
                type="search"
                value={searchQuery}
                onChange={(event) => onSearchChange(event.target.value)}
                placeholder='Search service, try "plumber"'
                aria-label="Search home services"
                className="min-w-0 flex-1 bg-transparent text-xs text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none sm:text-sm"
              />
              <button
                type="submit"
                aria-label="Search services"
                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#FACC15] text-[#111827] transition hover:brightness-95"
              >
                <Search className="h-4 w-4 stroke-[2.2]" />
              </button>
            </form>

            {/* Category filter pills */}
            <div
              role="tablist"
              aria-label="Filter services by category"
              className="mt-5 flex flex-wrap items-center justify-center gap-2"
            >
              {filterCategories.map((category) => {
                const isActive = activeFilter === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => onFilterChange(category)}
                    className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[11px] font-medium transition sm:text-xs ${
                      isActive
                        ? "bg-[#FFF629] font-semibold text-[#111827] shadow-sm"
                        : "border border-white/20 bg-white/15 text-white/95 hover:bg-white/25"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}