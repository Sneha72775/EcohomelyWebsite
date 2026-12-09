import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import SectionFrame from "../components/SectionFrame.jsx";
import ServicesHero from "../components/services/ServicesHero.jsx";
import ServicesComingSoon from "../components/services/ServicesComingSoon.jsx";
import YourNeedsYourChoiceBanner from "../components/YourNeedsYourChoiceBanner.jsx";
import Footer from "../components/Footer.jsx";

import ecohomelyIcon from "../assets/Eco.png";
import applianceRepairImg from "../assets/IMG.png";
import electricianImg from "../assets/IMG1.png";
import plumberImg from "../assets/watertankcleaning.png";
import cleaningImg from "../assets/cleaning.png";
import carpenterImg from "../assets/IMG4.png";
import painterImg from "../assets/painter.png";
import acRepairImg from "../assets/IMG6.png";
import roServicesImg from "../assets/service-ro.jpg";
import smartHomeImg from "../assets/service-smarthome.jpg";
import shiftingImg from "../assets/service-shifting.jpg";
import sofaCareImg from "../assets/sofaandcarpetcare.png";
import beautyImg from "../assets/butyandwellness.png";
import proPortraitImg from "../assets/carwash.png";
import electricalPanelImg from "../assets/inverter.png";
import breakerBoxImg from "../assets/Geyser.png";
import doorwayArrivalImg from "../assets/watercandelivery.png";
import whyEcohomelyImg from "../assets/Drivers.png";
import teamImg from "../assets/Tutors.png";
import bathroomcleanImg from "../assets/bathroomclean.png";
import petscontrolImg from "../assets/petscontrol.png";
import interiordesignImg from "../assets/interiordesign.png";
import photographyImg from "../assets/Photography.png";
import furnitureImg from "../assets/furniture.png";

const serviceGroups = [
  {
    id: "repairs-maintenance",
    heading: "Repairs & Maintenance",
    items: [
      {
        id: "electrician",
        title: "Electrician",
        description: "Wiring, fans, switches & MCB repairs",
        image: electricianImg,
        alt: "Electrician repairing a wall switchboard",
        popular: true,
        tags: ["Repairs"],
      },
      {
        id: "plumber",
        title: "Plumber",
        description: "Leaks, fittings, blockages & bathroom care",
        image: plumberImg,
        alt: "Plumber fixing sink pipe fittings",
        popular: true,
        tags: ["Repairs"],
      },
      {
        id: "ac-repair",
        title: "AC Repair",
        description: "Service, gas refill, install & uninstall",
        image: acRepairImg,
        alt: "Technician servicing a wall air conditioner",
        popular: false,
        tags: ["Repairs", "Installation"],
      },
      {
        id: "appliance-repair",
        title: "Appliance Repair",
        description: "Fridge, washing machine, TV & more",
        image: applianceRepairImg,
        alt: "Technician repairing a home television",
        popular: false,
        tags: ["Repairs"],
      },
      {
        id: "carpenter",
        title: "Carpenter",
        description: "Furniture repair, doors & fittings",
        image: carpenterImg,
        alt: "Carpenter shaping wood at a workbench",
        popular: false,
        tags: ["Repairs", "Installation"],
      },
      {
        id: "ro-services",
        title: "RO Services",
        description: "RO install, service & AMC",
        image: roServicesImg,
        alt: "Technician servicing a kitchen RO water purifier",
        popular: false,
        tags: ["Repairs", "Installation"],
      },
      {
        id: "smart-home",
        title: "Smart Home",
        description: "CCTV, automation & smart locks",
        image: smartHomeImg,
        alt: "Technician configuring smart home automation and CCTV",
        popular: false,
        tags: ["Installation"],
      },
      {
        id: "car-wash",
        title: "Car Wash at Home",
        description: "Exterior & interior detailing",
        image: proPortraitImg,
        alt: "Ecohomely car care specialist ready for doorstep service",
        popular: false,
        tags: ["Cleaning", "Home Care"],
      },
    ],
  },
  {
    id: "cleaning-home-care",
    heading: "Cleaning & Home Care",
    items: [
      {
        id: "cleaning",
        title: "Cleaning",
        description: "Deep home cleaning & kitchen care",
        image: cleaningImg,
        alt: "Cleaners sanitizing a living room and kitchen",
        popular: true,
        tags: ["Cleaning", "Home Care"],
      },
      {
        id: "water-can-delivery",
        title: "Water Can Delivery",
        description: "Drinking water cans at your door",
        image: doorwayArrivalImg,
        alt: "Ecohomely specialist arriving at a customer's doorstep",
        popular: false,
        tags: ["Home Care"],
      },
      {
        id: "drivers",
        title: "Drivers",
        description: "Verified drivers on demand",
        image: whyEcohomelyImg,
        alt: "Verified Ecohomely professional arriving at a home",
        popular: false,
        tags: ["Home Care", "Lifestyle"],
      },
      {
        id: "house-shifting",
        title: "House Shifting",
        description: "Packers, movers & careful shifting",
        image: shiftingImg,
        alt: "Two Ecohomely movers carrying a packed box inside an apartment",
        popular: false,
        tags: ["Home Care"],
      },
      {
        id: "pest-control",
        title: "Pest Control",
        description: "Cockroach, termite & mosquito control",
        image: petscontrolImg,
        alt: "Technician performing kitchen home care treatment",
        popular: false,
        tags: ["Home Care"],
      },
      {
        id: "water-tank-cleaning",
        title: "Water Tank Cleaning",
        description: "Overhead & underground tank cleaning",
        image: plumberImg,
        alt: "Technician servicing residential water systems",
        popular: false,
        tags: ["Cleaning", "Home Care"],
      },
      {
        id: "sofa-carpet-care",
        title: "Sofa & Carpet Care",
        description: "Shampooing & deep fabric cleaning",
        image: sofaCareImg,
        alt: "Technician deep cleaning a living room sofa",
        popular: false,
        tags: ["Cleaning"],
      },
      {
        id: "bathroom-deep-clean",
        title: "Bathroom Deep Clean",
        description: "Tiles, fittings & full sanitizing",
        image:bathroomcleanImg,
        alt: "Technician cleaning bathroom sink and tiled wall",
        popular: false,
        tags: ["Cleaning"],
      },
    ],
  },
  {
    id: "improvement-learning-lifestyle",
    heading: "Improvement, Learning & Lifestyle",
    items: [
      {
        id: "painter",
        title: "Painter",
        description: "Interior & exterior home painting",
        image: painterImg,
        alt: "Painter rolling paint onto an interior wall",
        popular: false,
        tags: ["Painting"],
      },
      {
        id: "interior-designers",
        title: "Interior Designers",
        description: "Design & execution for your home",
        image: interiordesignImg,
        alt: "Craftsman working on interior woodwork",
        popular: false,
        tags: ["Painting", "Lifestyle"],
      },
      {
        id: "tutors",
        title: "Tutors",
        description: "Home tuition for school subjects",
        image: teamImg,
        alt: "Ecohomely team of verified local professionals",
        popular: false,
        tags: ["Learning"],
      },
      {
        id: "photography",
        title: "Photography",
        description: "Events, portraits & family shoots",
        image: photographyImg,
        alt: "Service specialist greeting a family at home",
        popular: false,
        tags: ["Lifestyle"],
      },
      {
        id: "beauty-wellness",
        title: "Beauty & Wellness",
        description: "Salon & wellness at home",
        image: beautyImg,
        alt: "Beautician providing a relaxing facial treatment at home",
        popular: false,
        tags: ["Lifestyle"],
      },
      {
        id: "furniture-assembly",
        title: "Furniture Assembly",
        description: "Doors, racks & installation",
        image: furnitureImg,
        alt: "Carpenter assembling wooden home furniture",
        popular: false,
        tags: ["Installation"],
      },
      {
        id: "inverter-battery",
        title: "Inverter & Battery",
        description: "Sales, service & replacement",
        image: electricalPanelImg,
        alt: "Technician inspecting a home electrical panel",
        popular: false,
        tags: ["Repairs", "Installation"],
      },
      {
        id: "geyser-services",
        title: "Geyser Services",
        description: "Install, repair & maintenance",
        image: breakerBoxImg,
        alt: "Technician checking wall electrical connections",
        popular: false,
        tags: ["Repairs", "Installation"],
      },
    ],
  },
];

function ServiceCard({ service }) {
  return (
    <article className="flex flex-col justify-between rounded-[16px] border border-[#E5E7EB] bg-[#F9FAFB] p-3.5 transition-shadow hover:shadow-md">
      <div>
        <div className="mb-3.5 h-[145px] w-full overflow-hidden rounded-[12px] bg-gray-100">
          <img
            src={service.image}
            alt={service.alt}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-300 hover:scale-105"
          />
        </div>

        <div className="mb-1 flex flex-wrap items-center gap-2">
          <h3 className="text-base font-semibold text-[#111827]">
            {service.title}
          </h3>
          {service.popular && (
            <span className="rounded-full bg-[#FEF3C7] px-2 py-0.5 text-[10px] font-semibold text-[#92400E]">
              Popular
            </span>
          )}
        </div>

        <p className="mb-4 text-xs leading-relaxed text-[#6B7280]">
          {service.description}
        </p>
      </div>

      <a
        href="#your-needs"
        className="inline-flex w-fit items-center gap-1.5 text-xs font-medium text-[#111827] transition-colors hover:text-[#036246]"
      >
        <span>Open in app</span>
        <span aria-hidden="true" className="text-sm leading-none">
          &rarr;
        </span>
      </a>
    </article>
  );
}

export default function Services() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("All services");
  const [iconFailed, setIconFailed] = useState(false);

  const filteredGroups = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return serviceGroups
      .map((group) => {
        const items = group.items.filter((item) => {
          const matchesFilter =
            activeFilter === "All services" || item.tags.includes(activeFilter);
          const matchesQuery =
            !query ||
            item.title.toLowerCase().includes(query) ||
            item.description.toLowerCase().includes(query) ||
            group.heading.toLowerCase().includes(query);

          return matchesFilter && matchesQuery;
        });

        return { ...group, items };
      })
      .filter((group) => group.items.length > 0);
  }, [searchQuery, activeFilter]);

  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      <Navbar activeHref="/services" downloadHref="#your-needs" />

      <main>
        <SectionFrame>
          <ServicesHero
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
          />
        </SectionFrame>

        {/* Service category grids */}
        <SectionFrame>
          <div id="services-catalog" className="w-full bg-white py-12 lg:py-16">
          <div className="mx-auto flex max-w-[1440px] flex-col gap-14 px-4 sm:px-8 lg:px-14">
            {filteredGroups.length === 0 ? (
              <div className="mx-auto flex w-full max-w-[540px] flex-col items-center rounded-[20px] border border-[#E5E7EB] bg-[#F9FAFB] px-6 py-12 text-center">
                <p className="font-jakarta text-lg font-bold text-[#111827]">
                  No matching services found
                </p>
                <p className="mt-1.5 text-xs text-[#6B7280] sm:text-sm">
                  Try searching another keyword or reset the category filter to
                  browse all services.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setActiveFilter("All services");
                  }}
                  className="mt-5 cursor-pointer rounded-full bg-[#036246] px-5 py-2 text-xs font-semibold text-white transition hover:bg-[#024e38]"
                >
                  Show all services
                </button>
              </div>
            ) : (
              filteredGroups.map((group) => (
                <section
                  key={group.id}
                  aria-labelledby={group.id}
                  className="mx-auto w-full max-w-[1192px]"
                >
                  <div className="mb-6">
                    <div className="mb-2 flex items-center gap-2">
                      {!iconFailed ? (
                        <img
                          src={ecohomelyIcon}
                          alt=""
                          aria-hidden="true"
                          onError={() => setIconFailed(true)}
                          className="site-logo object-contain"
                        />
                      ) : (
                        <span className="grid h-4 w-4 shrink-0 place-items-center rounded bg-[#036246] text-[10px] font-black text-white">
                          e
                        </span>
                      )}
                      <span className="text-[13px] font-semibold text-[#111827]">
                        Services
                      </span>
                    </div>

                    <h2
                      id={group.id}
                      className="font-jakarta text-2xl font-bold tracking-[-0.02em] text-[#111827] sm:text-3xl lg:text-[34px]"
                    >
                      {group.heading}
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {group.items.map((service) => (
                      <ServiceCard key={service.id} service={service} />
                    ))}
                  </div>
                </section>
              ))
            )}
          </div>
          </div>
        </SectionFrame>

        <SectionFrame>
          <ServicesComingSoon onViewInstantServices={() => navigate("/instant-services")} />
        </SectionFrame>
        <SectionFrame>
          <YourNeedsYourChoiceBanner />
        </SectionFrame>
      </main>

      <SectionFrame
        className="border-b-0"
        innerClassName="bg-[#036246]"
        showInnerBorder={false}
      >
        <Footer showTopBadge={false} />
      </SectionFrame>
    </div>
  );
}
