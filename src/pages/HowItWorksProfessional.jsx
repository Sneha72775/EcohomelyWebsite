import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Download,
  MapPin,
  Rocket,
  ShieldCheck,
  Smartphone,
  Star,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import SectionFrame from '../components/SectionFrame';
import Footer from '../components/Footer';
import YourNeedsYourChoiceBanner from '../components/YourNeedsYourChoiceBanner';
import downloadBannerBgImg from '../assets/Ecoapp.png';
import splashPhoneImg from '../assets/iPhone 14 Pro.png';
import professionalAvatarImg from '../assets/ecoprofessional.png';
import partnerGreetingImg from '../assets/IMG1.png';
import {
  BrandMark,
  HowItWorksFaqSection,
  HowItWorksHero,
  SectionTag,
  StoreDownloadButtons,
} from '../components/howItWorks/HowItWorksShared';
import { useAppShowcaseCarousel } from '../components/howItWorks/useAppShowcaseCarousel';

const professionalBenefits = [
  {
    title: 'Your own profile',
    desc: 'A public profile with your skills, experience and photos.',
  },
  {
    title: 'Show your skills',
    desc: 'List the jobs you do best so customers find the right person.',
  },
  {
    title: 'Choose your availability',
    desc: 'Set when you are available you stay in control of your day.',
  },
  {
    title: 'Talk directly',
    desc: 'Chat and call customers inside the app, number private.',
  },
  {
    title: 'Build your name',
    desc: 'Good work earns reviews that bring your profile forward.',
  },
  {
    title: 'No promises, just discovery',
    desc: 'We help customers near you discover your profile the choice is always theirs.',
  },
];

const joinSteps = [
  {
    num: 1,
    title: 'Download',
    desc: 'Get the Ecohomely Pro app.',
    Icon: Download,
  },
  {
    num: 2,
    title: 'Register',
    desc: 'Sign up with your phone number.',
    Icon: Smartphone,
  },
  {
    num: 3,
    title: 'Fill your profile',
    desc: 'Skills, experience, photos & areas you serve.',
    Icon: ClipboardList,
  },
  {
    num: 4,
    title: 'Verification',
    desc: 'We check your ID, photo & profile details.',
    Icon: ShieldCheck,
  },
  {
    num: 5,
    title: 'Start',
    desc: 'Go online and get discovered near you.',
    Icon: Rocket,
  },
];

const verificationDocuments = [
  'Government-issued ID',
  'Phone number (for OTP verification)',
  'A clear profile photo',
  'Your skills & experience details',
];

function ProPhoneFrame({ children, className = '' }) {
  return (
    <div
      className={`w-full max-w-[195px] aspect-[211/430] rounded-[28px] border-[5px] border-[#111827] bg-white overflow-hidden shadow-xl flex flex-col relative select-none ${className}`}
    >
      <div className="mx-auto mt-1.5 h-3.5 w-14 rounded-full bg-[#111827] shrink-0 z-10" />
      <div className="flex-1 flex flex-col overflow-hidden">{children}</div>
      <div className="mx-auto mb-1.5 h-1 w-14 rounded-full bg-[#111827]/25 shrink-0" />
    </div>
  );
}

const proAppScreens = [
  {
    id: 'splash',
    alt: 'Ecohomely Pro splash screen',
    render: () => (
      <img
        src={splashPhoneImg}
        alt="Ecohomely Pro splash screen"
        className="w-full max-w-[195px] h-auto object-contain object-bottom drop-shadow-xl select-none"
      />
    ),
  },
  {
    id: 'onboarding',
    alt: 'Ecohomely Pro onboarding screen',
    render: () => (
      <ProPhoneFrame>
        <div className="flex-1 bg-[#F4F8F6] flex flex-col items-center justify-center px-3 pt-2">
          <div className="w-16 h-16 rounded-2xl bg-white shadow-sm border border-[#036246]/15 flex items-center justify-center">
            <BrandMark className="w-9 h-9" />
          </div>
          <div className="mt-2.5 flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-[#036246]/30" />
            <span className="h-1.5 w-4 rounded-full bg-[#036246]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#036246]/30" />
          </div>
        </div>
        <div className="bg-[#036246] text-white px-3 pt-4 pb-3 rounded-t-[20px] text-center">
          <div className="mx-auto -mt-7 mb-2 w-8 h-8 rounded-xl bg-white shadow flex items-center justify-center">
            <BrandMark className="w-5 h-5" />
          </div>
          <p className="text-[11px] font-bold leading-tight">
            Get More Customers
          </p>
          <p className="text-[8px] text-white/80 mt-1 leading-snug">
            Create your verified profile and connect with nearby homes.
          </p>
          <div className="mt-3 flex gap-1.5">
            <span className="flex-1 rounded-full border border-white/40 py-1 text-[8px] font-semibold">
              Skip
            </span>
            <span className="flex-1 rounded-full bg-[#F5C418] text-[#111827] py-1 text-[8px] font-bold">
              Next
            </span>
          </div>
        </div>
      </ProPhoneFrame>
    ),
  },
  {
    id: 'profile',
    alt: 'Ecohomely Pro profile verification screen',
    render: () => (
      <ProPhoneFrame>
        <div className="bg-[#036246] text-white px-3 py-2 text-center">
          <p className="text-[10px] font-bold">Pro Verification</p>
          <p className="text-[7px] text-white/80">Stand out with a verified badge</p>
        </div>
        <div className="flex-1 bg-[#F8FAF9] p-2.5 flex flex-col gap-2">
          <div className="relative h-24 rounded-xl overflow-hidden bg-[#E5EFEA]">
            <img
              src={partnerGreetingImg}
              alt="Verified Ecohomely professional"
              className="w-full h-full object-cover object-top"
            />
            <span className="absolute bottom-1.5 left-1.5 rounded-full bg-[#036246] text-white text-[7px] font-semibold px-2 py-0.5 flex items-center gap-1">
              <Check className="w-2.5 h-2.5" /> ID Verified
            </span>
          </div>
          <div className="rounded-xl bg-white border border-gray-200 p-2 space-y-1.5">
            <div className="flex items-center justify-between text-[8px] font-semibold text-[#111827]">
              <span>Government ID</span>
              <span className="text-[#036246]">Uploaded</span>
            </div>
            <div className="flex items-center justify-between text-[8px] font-semibold text-[#111827]">
              <span>Skills & Areas</span>
              <span className="text-[#036246]">Completed</span>
            </div>
          </div>
          <div className="mt-auto rounded-full bg-[#036246] text-white text-[8px] font-bold py-1.5 text-center">
            Submit for Review
          </div>
        </div>
      </ProPhoneFrame>
    ),
  },
  {
    id: 'requests',
    alt: 'Ecohomely Pro incoming customer requests screen',
    render: () => (
      <ProPhoneFrame>
        <div className="bg-[#036246] text-white px-3 py-2.5 flex items-center justify-between">
          <div>
            <p className="text-[7px] text-white/75">Online Now</p>
            <p className="text-[10px] font-bold">Nearby Requests</p>
          </div>
          <span className="h-5 px-2 rounded-full bg-[#F5C418] text-[#111827] text-[8px] font-bold flex items-center">
            Active
          </span>
        </div>
        <div className="flex-1 bg-[#F8FAF9] p-2.5 flex flex-col gap-2">
          <div className="rounded-xl bg-white border border-gray-200 p-2 shadow-2xs">
            <div className="flex items-center justify-between">
              <span className="text-[9px] font-bold text-[#111827]">
                Fan Installation
              </span>
              <span className="text-[9px] font-extrabold text-[#036246]">
                ₹299
              </span>
            </div>
            <p className="mt-1 flex items-center gap-1 text-[7.5px] text-[#6B7280]">
              <MapPin className="w-2.5 h-2.5 text-[#036246]" /> 1.4 km away • Today 4 PM
            </p>
            <div className="mt-2 flex gap-1.5">
              <span className="flex-1 rounded-md bg-[#036246] text-white text-[7.5px] font-semibold py-1 text-center">
                Accept
              </span>
              <span className="flex-1 rounded-md border border-gray-200 text-[#111827] text-[7.5px] font-semibold py-1 text-center">
                Chat
              </span>
            </div>
          </div>
          <div className="rounded-xl bg-white border border-gray-200 p-2">
            <div className="flex items-center justify-between">
              <span className="text-[9px] font-bold text-[#111827]">
                Switchboard Repair
              </span>
              <span className="text-[9px] font-extrabold text-[#036246]">
                ₹199
              </span>
            </div>
            <p className="mt-1 text-[7.5px] text-[#6B7280]">
              2.1 km away • Tomorrow 10 AM
            </p>
          </div>
        </div>
      </ProPhoneFrame>
    ),
  },
  {
    id: 'earnings',
    alt: 'Ecohomely Pro earnings dashboard screen',
    render: () => (
      <ProPhoneFrame>
        <div className="bg-[#036246] text-white px-3 pt-2.5 pb-3">
          <p className="text-[8px] text-white/80">Today&apos;s Earnings</p>
          <p className="text-lg font-extrabold leading-tight mt-0.5">₹1,950</p>
          <div className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-white/15 px-2 py-0.5 text-[7px]">
            <Star className="w-2.5 h-2.5 fill-[#F5C418] text-[#F5C418]" /> 4.9 Rating • 4 Jobs
          </div>
        </div>
        <div className="flex-1 bg-[#F8FAF9] p-2.5 flex flex-col gap-1.5">
          <p className="text-[8px] font-bold text-[#111827]">Recent Jobs</p>
          {[
            { job: 'MCB Replacement', amount: '₹650' },
            { job: 'Ceiling Fan Fix', amount: '₹450' },
            { job: 'Wiring Inspection', amount: '₹850' },
          ].map((item) => (
            <div
              key={item.job}
              className="rounded-lg bg-white border border-gray-200 px-2 py-1.5 flex items-center justify-between"
            >
              <span className="text-[8px] font-medium text-[#111827]">
                {item.job}
              </span>
              <span className="text-[8px] font-bold text-[#036246]">
                {item.amount}
              </span>
            </div>
          ))}
        </div>
      </ProPhoneFrame>
    ),
  },
];

export default function HowItWorksProfessionalsPage({
  customersPath = '/how-it-works-customer',
  onSelectCustomers,
}) {
  const navigate = useNavigate();
  const [audience, setAudience] = useState('professionals');

  const {
    activeSlide,
    isDesktop,
    atScrollEnd,
    trackRef: phoneTrackRef,
    visibleItems: visibleProScreens,
    goToSlide: goToProSlide,
    syncScroll: syncProScroll,
  } = useAppShowcaseCarousel(proAppScreens);

  const handleAudienceToggle = (nextAudience) => {
    setAudience(nextAudience);

    if (nextAudience === 'customers') {
      if (typeof onSelectCustomers === 'function') {
        onSelectCustomers();
        return;
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      navigate(customersPath);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#111827] font-['Plus_Jakarta_Sans',sans-serif] antialiased selection:bg-[#036246] selection:text-white">
      <Navbar activeHref="/how-it-works-customer" />

      <SectionFrame>
        <HowItWorksHero
          headingLines={['SIMPLE, FROM START TO DONE']}
          audience={audience}
          onSelectAudience={handleAudienceToggle}
        />
      </SectionFrame>

      {/* ================= BENEFITS: WHAT YOU GET AS A PROFESSIONAL ================= */}
      <SectionFrame>
        <section className="max-w-[1128px] mx-auto px-5 sm:px-8 lg:px-10 pt-14 pb-10 bg-white">
        <div className="mb-8">
          <SectionTag label="Benefits" />
          <h2 className="text-2xl sm:text-[32px] font-bold tracking-tight text-[#111827] leading-tight">
            What you get as a
            <br />
            professional
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {professionalBenefits.map((benefit) => (
            <div
              key={benefit.title}
              className="rounded-2xl border border-[#E5E7EB] bg-white p-6 flex flex-col justify-between min-h-[144px] transition-colors hover:border-[#036246]/35"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-[15px] font-bold text-[#111827] leading-snug">
                  {benefit.title}
                </h3>
                <span
                  aria-hidden="true"
                  className="w-5 h-5 rounded-full bg-[#036246] text-white flex items-center justify-center shrink-0"
                >
                  <Check className="w-3 h-3 stroke-[3]" />
                </span>
              </div>
              <p className="mt-6 text-xs text-[#6B7280] leading-relaxed">
                {benefit.desc}
              </p>
            </div>
          ))}
        </div>
        </section>
      </SectionFrame>

      {/* ================= HOW TO JOIN: FIVE STEPS TO YOUR FIRST CUSTOMER ================= */}
      <SectionFrame>
        <section className="max-w-[1128px] mx-auto px-5 sm:px-8 lg:px-10 py-10 bg-white">
        <div className="mb-8">
          <SectionTag label="How to Join" />
          <h2 className="text-2xl sm:text-[32px] font-bold tracking-tight text-[#111827] leading-tight">
            Five steps to your
            <br />
            first customer
          </h2>
        </div>

        {/* Desktop numbered step track */}
        <div
          aria-hidden="true"
          className="hidden lg:grid grid-cols-5 relative mb-4"
        >
          <div className="absolute top-1/2 left-[10%] right-[10%] h-[1.5px] -translate-y-1/2 bg-[#E5E7EB]" />
          {joinSteps.map((step) => (
            <div key={step.num} className="relative z-10 flex justify-center">
              <span className="w-7 h-7 rounded-full bg-[#036246] text-white text-xs font-bold flex items-center justify-center shadow-2xs ring-4 ring-white">
                {step.num}
              </span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
          {joinSteps.map((step) => {
            const StepIcon = step.Icon;
            return (
              <div
                key={step.num}
                className="rounded-2xl p-5 flex flex-col justify-between border border-[#036246]/15 min-h-[155px]"
                style={{
                  backgroundColor:
                    'var(--Primary-Brand-Green-green-25, #0362461A)',
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="w-9 h-9 rounded-lg bg-[#0362461A] border border-[#036246]/20 flex items-center justify-center shrink-0 text-[#036246]">
                    <StepIcon className="w-4 h-4" />
                  </div>
                  <span className="lg:hidden w-6 h-6 rounded-full bg-[#036246] text-white text-[11px] font-bold flex items-center justify-center">
                    {step.num}
                  </span>
                </div>

                <div className="mt-7">
                  <h3 className="text-sm font-bold text-[#111827]">
                    {step.title}
                  </h3>
                  <p className="text-xs text-[#374151] mt-1 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
        </section>
      </SectionFrame>

      {/* ================= THE PRO APP: DOCUMENTS NEEDED FOR VERIFICATION ================= */}
      <SectionFrame>
        <section
          id="download"
          className="max-w-[1128px] mx-auto px-5 sm:px-8 lg:px-10 py-10"
        >
        <div className="relative rounded-[24px] overflow-hidden bg-[#DCE8EB] pt-10 sm:pt-12 pb-5 sm:pb-6 px-6 sm:px-10 border border-[#036246]/10">
          <img
            src={downloadBannerBgImg}
            alt="Ecohomely professionals outdoor backdrop"
            className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
          />

          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(180deg, rgba(226, 239, 243, 0.95) 0%, rgba(226, 239, 243, 0.82) 38%, rgba(226, 239, 243, 0.18) 72%, rgba(0, 0, 0, 0.14) 100%)',
            }}
          />

          <div className="relative z-10 flex flex-col md:flex-row md:items-start justify-between gap-6">
            <div>
              <SectionTag label="The Pro App" />
              <h2 className="text-2xl sm:text-[34px] font-bold tracking-tight text-[#111827] leading-[1.16] max-w-[310px]">
                Documents needed
                <br />
                for verification
              </h2>
            </div>

            <div className="hidden lg:inline-flex items-center gap-2 rounded-full bg-white/85 backdrop-blur-xs p-1.5 shadow-sm border border-white self-center">
              <div className="w-10 h-10 rounded-full bg-[#036246] flex items-center justify-center p-2">
                <BrandMark className="w-5 h-5 brightness-0 invert" />
              </div>
              <img
                src={professionalAvatarImg}
                alt="Verified Ecohomely professional"
                className="w-10 h-10 rounded-full object-cover object-top"
              />
            </div>

            <div className="max-w-[300px]">
              <ul className="space-y-2">
                {verificationDocuments.map((doc) => (
                  <li
                    key={doc}
                    className="flex items-center gap-2.5 text-xs font-medium text-[#111827]"
                  >
                    <span className="w-4 h-4 rounded-full bg-[#036246] text-white flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </span>
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>

              <StoreDownloadButtons />
            </div>
          </div>

          <div
            ref={phoneTrackRef}
            onScroll={syncProScroll}
            className="relative z-10 mt-10 sm:mt-12 grid grid-flow-col auto-cols-[calc((100%_-_0.75rem)/2)] items-end gap-3 overflow-x-auto scroll-smooth snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:auto-cols-[calc((100%_-_1.5rem)/3)] lg:grid-flow-row lg:auto-cols-auto lg:grid-cols-5 lg:gap-4 lg:overflow-visible"
          >
            {visibleProScreens.map((screen) => (
              <div
                key={screen.id}
                className="snap-start flex justify-center items-end"
              >
                {screen.render()}
              </div>
            ))}
          </div>

          <div className="relative z-10 mt-3 flex justify-end">
            <div className="inline-flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => goToProSlide(-1)}
                disabled={activeSlide === 0}
                aria-label="Previous Pro app screens"
                className="flex h-6 w-6 items-center justify-center rounded-full bg-white/85 text-[#111827] shadow-xs transition hover:bg-white active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => goToProSlide(1)}
                disabled={
                  isDesktop
                    ? activeSlide === proAppScreens.length - 1
                    : atScrollEnd
                }
                aria-label="Next Pro app screens"
                className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#111827] shadow-sm transition hover:bg-white/95 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
              >
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
        </section>
      </SectionFrame>

      <SectionFrame>
        <HowItWorksFaqSection />
      </SectionFrame>
      <SectionFrame>
        <YourNeedsYourChoiceBanner />
      </SectionFrame>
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
