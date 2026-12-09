import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowDownToLine,
  Check,
  ChevronLeft,
  ChevronRight,
  CircleCheck,
  LogIn,
  User,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import SectionFrame from '../components/SectionFrame';
import Footer from '../components/Footer';
import YourNeedsYourChoiceBanner from '../components/YourNeedsYourChoiceBanner';
import downloadBannerBgImg from '../assets/pro-bg.png';
import splashPhoneImg from '../assets/your.png';
import onboardingPhoneImg from '../assets/Professional1.svg';
import profilePhoneImg from '../assets/Professional2.svg';
import requestsPhoneImg from '../assets/Professional3.svg';
import earningsPhoneImg from '../assets/Professional4.svg';
import {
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
    desc: 'Set when you are available you stay in control of your time.',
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
    Icon: ArrowDownToLine,
  },
  {
    num: 2,
    title: 'Register',
    desc: 'Sign up with your phone number.',
    Icon: LogIn,
  },
  {
    num: 3,
    title: 'Fill your profile',
    desc: 'Skills, experience, photos & areas you serve.',
    Icon: User,
  },
  {
    num: 4,
    title: 'Verification',
    desc: 'We check your ID, photo & profile details.',
    Icon: CircleCheck,
  },
  {
    num: 5,
    title: 'Start',
    desc: 'Go online and get discovered near you.',
    Icon: ArrowDownToLine,
  },
];

const verificationDocuments = [
  'Government-issued ID',
  'Phone number (for OTP verification)',
  'A clear profile photo',
  'Your skills & experience details',
];

function ProPhoneAsset({ src, alt, className = '' }) {
  return (
    <img
      src={src}
      alt={alt}
      className={`w-full max-w-[195px] h-auto object-contain object-bottom drop-shadow-xl select-none ${className}`}
    />
  );
}

const proAppScreens = [
  {
    id: 'splash',
    src: splashPhoneImg,
    alt: 'Ecohomely Pro splash screen',
  },
  {
    id: 'onboarding',
    src: onboardingPhoneImg,
    alt: 'Ecohomely Pro onboarding screen',
  },
  {
    id: 'profile',
    src: profilePhoneImg,
    alt: 'Ecohomely Pro profile verification screen',
  },
  {
    id: 'requests',
    src: requestsPhoneImg,
    alt: 'Ecohomely Pro incoming customer requests screen',
  },
  {
    id: 'earnings',
    src: earningsPhoneImg,
    alt: 'Ecohomely Pro earnings dashboard screen',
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

          <div className="rounded-2xl border border-[#E5E7EB] bg-white overflow-hidden grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 divide-y sm:divide-y-0 sm:[&>*:nth-child(n+3)]:border-t lg:[&>*:nth-child(n+3)]:border-t-0 lg:[&>*:nth-child(n+4)]:border-t sm:[&>*:nth-child(2n)]:border-l lg:[&>*:nth-child(2n)]:border-l-0 lg:[&>*:nth-child(3n+2)]:border-l lg:[&>*:nth-child(3n)]:border-l border-[#E5E7EB]">
            {professionalBenefits.map((benefit) => (
              <div
                key={benefit.title}
                className="bg-white p-6 sm:p-7 flex flex-col justify-between min-h-[168px] border-[#E5E7EB] transition-colors hover:bg-[#F9FBFA]"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-[15px] font-bold text-[#111827] leading-snug">
                    {benefit.title}
                  </h3>
                  <span
                    aria-hidden="true"
                    className="w-5 h-5 rounded-full bg-[#036246] text-white flex items-center justify-center shrink-0 mt-0.5"
                  >
                    <Check className="w-3 h-3 stroke-[3]" />
                  </span>
                </div>
                <p className="mt-7 text-xs text-[#6B7280] leading-relaxed">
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
              className="absolute inset-0 w-full h-full object-cover object-center filter-none pointer-events-none"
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
                  <ProPhoneAsset src={screen.src} alt={screen.alt} />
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