import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import ecohomelyEIcon from '../../assets/Eco.png';
import faqTechnicianImg from '../../assets/IMG1.png';
import faqCleaningImg from '../../assets/IMG.png';
import faqCarpentryImg from '../../assets/IMG4.png';
import HeroPatternOverlay from '../HeroPatternOverlay.jsx';

/** Brand "e" mark from local assets. */
export function BrandMark({ className = 'w-4 h-4', alt = 'Ecohomely' }) {
  return (
    <img
      src={ecohomelyEIcon}
      alt={alt}
      className={`site-logo object-contain ${className}`}
    />
  );
}

/** Section eyebrow badge pairing the brand mark with a label. */
export function SectionTag({ label }) {
  return (
    <div className="inline-flex items-center gap-1.5 mb-2">
      <BrandMark className="w-4 h-4" alt="" />
      <span className="text-xs font-semibold text-[#036246] tracking-wide">
        {label}
      </span>
    </div>
  );
}

/** Shared hero banner with audience toggle for Customers and Professionals. */
export function HowItWorksHero({
  headingLines,
  audience,
  onSelectAudience,
}) {
  return (
    <section className="mx-auto w-full max-w-[1440px] px-4 py-4 sm:px-8 sm:py-5 lg:px-14">
      <div
        className="relative overflow-hidden rounded-[22px] lg:rounded-[28px] px-6 sm:px-10 py-14 sm:py-20 flex flex-col items-center justify-center text-center text-white shadow-sm lg:h-full"
        style={{
          backgroundColor: '#045D43',
          backgroundImage: `
            radial-gradient(ellipse 56% 64% at 50% 52%, rgba(196, 214, 58, 0.44) 0%, rgba(105, 168, 56, 0.24) 42%, rgba(4, 93, 67, 0) 76%),
            linear-gradient(135deg, #034E38 0%, #05694B 52%, #024430 100%)
          `,
        }}
      >
        <HeroPatternOverlay />

        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 50% 54%, rgba(255, 246, 41, 0.18) 0%, rgba(255, 246, 41, 0) 62%)',
          }}
        />

        <div className="relative z-10 max-w-[721px] mx-auto flex flex-col items-center">
          <p className="text-[11px] sm:text-xs font-medium text-white/90 mb-3 tracking-wide">
            Home <span className="mx-1.5 text-[#E8D848] font-semibold">//</span>{' '}
            How it Works
          </p>

          <h1 className="text-3xl sm:text-[42px] md:text-[46px] font-extrabold uppercase tracking-tight leading-[1.14] text-white">
            {headingLines.map((line, idx) => (
              <span key={line}>
                {idx > 0 && <br />}
                <span className="inline-block border-b-2 border-white/90 pb-1.5">
                  {line}
                </span>
              </span>
            ))}
          </h1>

          <p className="mt-3.5 text-xs sm:text-[13px] text-white/90 max-w-md mx-auto leading-relaxed font-normal">
            Two journeys, one app: here is exactly how Ecohomely works today,
            for customers and for professionals.
          </p>

          <div
            role="group"
            aria-label="Audience switcher"
            className="mt-6 inline-flex items-center bg-white rounded-full p-1 shadow-sm"
          >
            <button
              type="button"
              onClick={() => onSelectAudience('customers')}
              aria-pressed={audience === 'customers'}
              className={`px-5 py-2 rounded-full text-xs sm:text-[13px] font-semibold transition-all duration-200 cursor-pointer ${
                audience === 'customers'
                  ? 'bg-[#F5C418] text-[#111827] shadow-2xs'
                  : 'bg-transparent text-[#111827] hover:bg-gray-100'
              }`}
            >
              For Customers
            </button>

            <button
              type="button"
              onClick={() => onSelectAudience('professionals')}
              aria-pressed={audience === 'professionals'}
              className={`px-5 py-2 rounded-full text-xs sm:text-[13px] font-semibold transition-all duration-200 cursor-pointer ${
                audience === 'professionals'
                  ? 'bg-[#F5C418] text-[#111827] shadow-2xs'
                  : 'bg-transparent text-[#111827] hover:bg-gray-100'
              }`}
            >
              For Professionals
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/** App Store and Google Play badge buttons. */
export function StoreDownloadButtons({ className = 'mt-4' }) {
  return (
    <div className={`flex flex-wrap items-center gap-2.5 ${className}`}>
      <button
        type="button"
        className="bg-[#0B0D10] hover:bg-black text-white px-3.5 py-2 rounded-lg flex items-center gap-2 text-left transition shadow-xs cursor-pointer border border-white/10"
      >
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className="w-4 h-4 shrink-0"
          aria-hidden="true"
        >
          <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.78-.96 2.84 1.04.08 2.08-.52 2.72-1.3z" />
        </svg>
        <div>
          <div className="text-[8px] leading-none text-white/80">
            Download on the
          </div>
          <div className="text-xs font-semibold leading-tight mt-0.5">
            App Store
          </div>
        </div>
      </button>

      <button
        type="button"
        className="bg-[#0B0D10] hover:bg-black text-white px-3.5 py-2 rounded-lg flex items-center gap-2 text-left transition shadow-xs cursor-pointer border border-white/10"
      >
        <svg
          viewBox="0 0 24 24"
          className="w-4 h-4 shrink-0"
          aria-hidden="true"
        >
          <path
            fill="#4285F4"
            d="M3.61 1.814L13.793 12 3.61 22.186a1.96 1.96 0 0 1-.46-1.268V3.082c0-.496.176-.946.46-1.268z"
          />
          <path
            fill="#34A853"
            d="M17.213 8.58L5.012 1.536c-.506-.293-1.053-.26-1.402.278L13.793 12l3.42-3.42z"
          />
          <path
            fill="#FBBC05"
            d="M17.213 15.42L13.793 12 3.61 22.186c.349.538.896.571 1.402.278l12.201-7.044z"
          />
          <path
            fill="#EA4335"
            d="M20.69 10.588l-3.477-2.008L13.793 12l3.42 3.42 3.477-2.008c.99-.571.99-2.253 0-2.824z"
          />
        </svg>
        <div>
          <div className="text-[8px] uppercase leading-none text-white/80">
            GET IT ON
          </div>
          <div className="text-xs font-semibold leading-tight mt-0.5">
            Google Play
          </div>
        </div>
      </button>
    </div>
  );
}

const DEFAULT_FAQS = [
  {
    q: 'How does Ecohomely work?',
    a: 'Ecohomely connects you with verified local service professionals. Simply download our app, search for the service you need, browse through professionals and book directly through the app. You can chat with professionals, see their ratings and schedule services at your convenience.',
  },
  {
    q: 'How are professionals verified?',
    a: 'Every professional undergoes government ID verification, background checks, address verification, and skill assessments before being listed on Ecohomely.',
  },
  {
    q: 'How much does it cost to use Ecohomely?',
    a: 'Downloading and browsing professionals on Ecohomely is completely free. You only pay for the service you agree upon with your chosen professional.',
  },
  {
    q: 'Can I book services on the website?',
    a: 'Currently, all bookings, in-app chats, and live tracking happen exclusively inside the Ecohomely mobile app for your privacy and security.',
  },
  {
    q: 'What areas do you currently serve?',
    a: 'We serve major residential neighborhoods across Hyderabad, Bengaluru, Pune, and expanding rapidly to more Indian cities.',
  },
  {
    q: "What if I'm not satisfied with the service?",
    a: 'Our customer support team steps in immediately to resolve any service issue, arrange a rework, or assist with dispute resolution.',
  },
  {
    q: 'How do I become a service professional on Ecohomely?',
    a: 'Download the Ecohomely Partner app, submit your KYC and trade credentials, complete verification, and start receiving nearby customer requests.',
  },
  {
    q: 'Do you charge commission from professionals?',
    a: 'We offer transparent, low-fee plans designed so local professionals keep more of what they earn without hidden middleman markups.',
  },
];

/** Shared FAQ section with circular photo collage and accordion list. */
export function HowItWorksFaqSection({ faqs = DEFAULT_FAQS }) {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <section
      id="faq"
      className="max-w-[1128px] mx-auto px-5 sm:px-8 lg:px-10 py-16"
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 mb-10">
        <div>
          <SectionTag label="Questions" />
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-900">
            Customers ask us
          </h2>
          <p className="text-xs text-gray-500 mt-1.5 max-w-xs leading-relaxed">
            Clear answers to help you book, pay and get your work done with
            confidence.
          </p>
        </div>

        {/* Figma collage group: technician (186px), "e" badge (132px), top-right (129px), bottom-right (142px) */}
        <div className="relative w-full max-w-[621px] min-h-[260px] sm:min-h-[300px] flex items-center justify-between gap-2 sm:gap-4 self-center lg:self-auto">
          {/* Main left circle (186px on desktop) */}
          <div className="w-32 h-32 sm:w-44 sm:h-44 lg:w-[186px] lg:h-[186px] rounded-full p-2 border-2 border-dashed border-[#036246] flex items-center justify-center shrink-0">
            <img
              src={faqTechnicianImg}
              alt="Technician"
              className="w-full h-full rounded-full object-cover border-2 border-white shadow-xs"
            />
          </div>

          {/* Center "e" circle (132px on desktop, offset slightly down like Figma) */}
          <div className="w-24 h-24 sm:w-32 sm:h-32 lg:w-[132px] lg:h-[132px] rounded-full p-2 border-2 border-dashed border-[#036246] flex items-center justify-center shrink-0 mt-10 sm:mt-16 lg:mt-[84px]">
            <div className="w-full h-full rounded-full bg-[#036246] text-white flex items-center justify-center shadow-xs p-3">
              <BrandMark className="w-10 h-10 sm:w-12 sm:h-12 brightness-0 invert" />
            </div>
          </div>

          {/* Right column: top circle (129px on desktop) & bottom circle (142px on desktop) */}
          <div className="flex flex-col items-center sm:items-end gap-3 sm:gap-4 shrink-0">
            <div className="w-24 h-24 sm:w-28 sm:h-28 lg:w-[129px] lg:h-[129px] rounded-full p-2 border-2 border-dashed border-[#036246] flex items-center justify-center lg:mt-5">
              <img
                src={faqCleaningImg}
                alt="Home cleaning"
                className="w-full h-full rounded-full object-cover border-2 border-white shadow-xs"
              />
            </div>

            <div className="w-28 h-28 sm:w-32 sm:h-32 lg:w-[142px] lg:h-[142px] rounded-full p-2 border-2 border-dashed border-[#036246] flex items-center justify-center">
              <img
                src={faqCarpentryImg}
                alt="Carpentry"
                className="w-full h-full rounded-full object-cover border-2 border-white shadow-xs"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {faqs.map((item, idx) => {
          const isOpen = openFaq === idx;
          return (
            <div
              key={item.q}
              className={`rounded-xl transition-all ${
                isOpen
                  ? 'bg-[#036246] text-white p-5 shadow-md'
                  : 'bg-[#F8F9FA] hover:bg-gray-100 text-gray-900 px-5 py-3.5'
              }`}
            >
              <button
                type="button"
                onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
              >
                <span className="text-xs sm:text-sm font-bold">{item.q}</span>
                <span
                  className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                    isOpen
                      ? 'bg-white text-[#036246]'
                      : 'bg-[#036246] text-white'
                  }`}
                >
                  {isOpen ? (
                    <Minus className="w-3.5 h-3.5" />
                  ) : (
                    <Plus className="w-3.5 h-3.5" />
                  )}
                </span>
              </button>

              {isOpen && (
                <p className="mt-3 text-xs text-emerald-50/95 leading-relaxed pr-8">
                  {item.a}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}