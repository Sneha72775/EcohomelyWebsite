import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import SectionFrame from '../components/SectionFrame';
import fourStepsTeamImg from '../assets/forcustomer.png';
import openAppStepIcon from '../assets/openapp.png';
import chooseServiceStepIcon from '../assets/chooseservice.png';
import compareProsStepIcon from '../assets/compare.png';
import chatOrCallStepIcon from '../assets/chat.png';
import customerJourneyMobileImg from '../assets/iPhone 14 Pro.png';
import electricianServiceImg from '../assets/IMG1.png';
import plumberServiceImg from '../assets/IMG2.png';
import carpenterServiceImg from '../assets/IMG6.png';
import deepCleaningServiceImg from '../assets/IMG3.png';

import downloadBannerBgImg from '../assets/Ecoapp.png';
import appScreen1Img from '../assets/iPhone 14 Pro.png';
import appScreen2Img from '../assets/iPhone 14 Pro1.png';
import appScreen3Img from '../assets/iPhone 14 Pro2.png';
import appScreen4Img from '../assets/iPhone 14 Pro3.png';
import appScreen5Img from '../assets/iPhone 14 Pro4.png';

import YourNeedsYourChoiceBanner from '../components/YourNeedsYourChoiceBanner';
import Footer from '../components/Footer';
import {
  HowItWorksFaqSection,
  HowItWorksHero,
  SectionTag,
  StoreDownloadButtons,
} from '../components/howItWorks/HowItWorksShared';
import { useAppShowcaseCarousel } from '../components/howItWorks/useAppShowcaseCarousel';

const StepAssetIcon = ({ src, alt }) => (
  <div className="w-9 h-9 rounded-lg bg-[#0362461A] border border-[#036246]/20 flex items-center justify-center shrink-0 p-1.5">
    <img src={src} alt={alt} className="w-full h-full object-contain" />
  </div>
);

const StepBoxCard = ({ iconSrc, iconAlt, title, desc }) => (
  <div
    className="flex-1 rounded-2xl p-6 flex flex-col justify-between border border-[#036246]/15"
    style={{
      backgroundColor: 'var(--Primary-Brand-Green-green-25, #0362461A)',
    }}
  >
    <StepAssetIcon src={iconSrc} alt={iconAlt} />
    <div className="mt-10">
      <h3 className="text-sm font-bold text-[#111827]">{title}</h3>
      <p className="text-xs text-[#374151] mt-1 leading-relaxed">{desc}</p>
    </div>
  </div>
);

const steps = [
  {
    num: '(01)',
    title: 'Download the app',
    desc: 'Get Ecohomely free from Google Play (and the App Store, if live).',
  },
  {
    num: '(02)',
    title: 'Sign up',
    desc: 'Create your account with your phone number.',
  },
  {
    num: '(03)',
    title: 'Choose a service',
    desc: 'Pick from 30+ services for your home.',
  },
  {
    num: '(04)',
    title: 'Compare professionals',
    desc: 'Verified profiles, experience, ratings and reviews.',
  },
  {
    num: '(05)',
    title: 'Chat or call',
    desc: 'Connect directly in the app; your number stays private.',
  },
  {
    num: '(06)',
    title: 'Get the work done',
    desc: 'Your professional completes the job at your home.',
  },
  {
    num: '(07)',
    title: 'Rate your experience',
    desc: 'Your review helps the next family choose well.',
  },
];

const popularServices = [
  {
    title: 'Electrician',
    desc: 'Wiring, fans, switches & MCB repairs',
    img: electricianServiceImg,
  },
  {
    title: 'Plumber',
    desc: 'Leaks, fittings, blockages & bathroom',
    img: plumberServiceImg,
  },
  {
    title: 'Carpenter',
    desc: 'Doors, furniture, repair & installation',
    img: carpenterServiceImg,
  },
  {
    title: 'Deep Cleaning',
    desc: 'Full home deep cleaning & kitchen care',
    img: deepCleaningServiceImg,
  },
];

const appShowcaseScreens = [
  { src: appScreen1Img, alt: 'Ecohomely splash screen' },
  { src: appScreen2Img, alt: 'Choose your role onboarding screen' },
  { src: appScreen3Img, alt: 'Ecohomely home dashboard screen' },
  { src: appScreen4Img, alt: 'Booking details screen' },
  { src: appScreen5Img, alt: 'Active call with professional screen' },
];

export default function HowItWorksCustomerPage({
  professionalsPath = '/professionals',
  onSelectProfessionals,
}) {
  const navigate = useNavigate();
  const [audience, setAudience] = useState('customers');
  const [activeStep, setActiveStep] = useState(0);

  const {
    activeSlide,
    isDesktop,
    atScrollEnd,
    trackRef: phoneTrackRef,
    visibleItems: visibleShowcaseScreens,
    goToSlide: goToShowcaseSlide,
    syncScroll: syncShowcaseScroll,
  } = useAppShowcaseCarousel(appShowcaseScreens);

  const handleAudienceToggle = (nextAudience) => {
    setAudience(nextAudience);

    if (nextAudience === 'professionals') {
      if (typeof onSelectProfessionals === 'function') {
        onSelectProfessionals();
        return;
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      navigate(professionalsPath);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#111827] font-['Plus_Jakarta_Sans',sans-serif] antialiased selection:bg-[#036246] selection:text-white">
      <Navbar />

      <SectionFrame>
        <HowItWorksHero
          headingLines={['BOOK A PROFESSIONAL YOU', 'CAN TRUST.']}
          audience={audience}
          onSelectAudience={handleAudienceToggle}
        />
      </SectionFrame>

      {/* ================= FOUR STEPS IN THE APP ================= */}
      <SectionFrame>
        <section
          id="how-it-works"
          className="max-w-[1128px] mx-auto px-5 sm:px-8 lg:px-10 pt-14 pb-10 bg-white"
        >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <SectionTag label="How it Works" />
            <h2 className="text-2xl sm:text-[32px] font-bold tracking-tight text-[#111827] leading-tight">
              Four steps in the app
            </h2>
          </div>
          <p className="text-xs text-[#6B7280] max-w-[260px] leading-relaxed">
            No phone calls to strangers, no haggling over the phone—everything
            happens in the Ecohomely app.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
          <div className="flex flex-col gap-4">
            <StepBoxCard
              iconSrc={openAppStepIcon}
              iconAlt="Open the app"
              title="Open the app"
              desc="Download Ecohomely and sign up free."
            />
            <StepBoxCard
              iconSrc={chooseServiceStepIcon}
              iconAlt="Choose a service"
              title="Choose a service"
              desc="Pick the service you need from 30+ services in one app."
            />
          </div>

          <div className="relative rounded-2xl overflow-hidden min-h-[340px] border border-[#036246]/15 bg-[#0362461A]">
            <img
              src={fourStepsTeamImg}
              alt="Ecohomely verified professional greeting customer"
              className="w-full h-full object-cover object-top"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(to top, rgba(10, 26, 20, 0.84) 0%, rgba(10, 26, 20, 0.25) 45%, rgba(10, 26, 20, 0) 75%)',
              }}
            />
            <div className="absolute bottom-5 inset-x-5 text-center text-white">
              <div className="text-[32px] font-extrabold tracking-tight leading-none">
                99%
              </div>
              <div className="text-[11px] text-white/85 mt-1.5 font-medium">
                Customer Satisfaction Rate
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <StepBoxCard
              iconSrc={compareProsStepIcon}
              iconAlt="Compare professionals"
              title="Compare professionals"
              desc="Profiles, experience, ratings & reviews — you choose who comes."
            />
            <StepBoxCard
              iconSrc={chatOrCallStepIcon}
              iconAlt="Chat or call"
              title="Chat or call"
              desc="Connect directly in the app; your number stays private."
            />
          </div>
        </div>
        </section>
      </SectionFrame>

     {/* ================= YOUR JOURNEY, STEP BY STEP ================= */}
      <SectionFrame>
        <section className="max-w-[1128px] mx-auto px-5 sm:px-8 lg:px-10 py-14 bg-white">
          <div className="mb-8">
            <SectionTag label="For Customers" />
            <h2 className="text-2xl sm:text-[32px] font-bold tracking-tight text-[#111827] leading-tight">
              Your journey, step by step
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-5 flex justify-center">
              <img
                src={customerJourneyMobileImg}
                alt="Ecohomely customer mobile app screen"
                className="w-full max-w-[300px] sm:max-w-[320px] h-auto object-contain select-none"
              />
            </div>

            <div className="lg:col-span-7">
              {steps.map((step, index) => {
                const isActive = activeStep === index;
                const isLast = index === steps.length - 1;
                return (
                  <div
                    key={step.num}
                    role="button"
                    tabIndex={0}
                    onClick={() => setActiveStep(index)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveStep(index);
                      }
                    }}
                    className={`pl-5 pr-2 border-l-[3px] cursor-pointer transition-colors flex items-start justify-between gap-4 ${
                      isLast ? 'pb-1' : 'pb-6'
                    } ${
                      isActive
                        ? 'border-[#036246]'
                        : 'border-[#E5E7EB] hover:border-[#036246]/45'
                    }`}
                  >
                    <div>
                      <h3
                        style={{
                          fontFamily: 'var(--Font-Family-Heading, "Plus Jakarta Sans", sans-serif)',
                          fontSize: 'var(--Size-Heading-Three, 20px)',
                          lineHeight: 'var(--Line-Height-Heading-Three, 28px)',
                          letterSpacing: 'var(--Letter-Spacing-Mini, -0.01em)',
                        }}
                        className={`font-bold transition-colors ${
                          isActive ? 'text-[#036246]' : 'text-[#111827]'
                        }`}
                      >
                        {step.title}
                      </h3>
                      <p
                        style={{
                          fontFamily: 'var(--Font-Family-Body, "Plus Jakarta Sans", sans-serif)',
                          fontSize: 'var(--Size-Body-xl, 18px)',
                          lineHeight: 'var(--Line-Height-Body-xl, 26px)',
                          letterSpacing: 'var(--Letter-Spacing-None, 0em)',
                        }}
                        className="font-medium text-[#6B7280] mt-1.5"
                      >
                        {step.desc}
                      </p>
                    </div>
                    <span
                      className={`text-xs font-medium shrink-0 pt-1 ${
                        isActive ? 'text-[#036246]' : 'text-[#9CA3AF]'
                      }`}
                    >
                      {step.num}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </SectionFrame>

      {/* ================= POPULAR SERVICES ================= */}
      <SectionFrame>
        <section
          id="services"
          className="max-w-[1128px] mx-auto px-5 sm:px-8 lg:px-10 py-12 bg-white"
        >
        <div className="mb-6">
          <SectionTag label="Popular Services" />
          <h2 className="text-2xl sm:text-[32px] font-bold tracking-tight text-[#111827] leading-tight">
            What do you need today?
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {popularServices.map((srv) => (
            <div
              key={srv.title}
              className="group bg-white border border-[#E5E7EB] rounded-xl overflow-hidden flex flex-col transition-colors hover:border-[#036246]/35"
            >
              <div className="h-32 overflow-hidden bg-[#F3F4F6]">
                <img
                  src={srv.img}
                  alt={srv.title}
                  className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
                />
              </div>
              <div className="p-3.5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-[13px] font-bold text-[#111827] leading-snug">
                    {srv.title}
                  </h3>
                  <p className="text-[11px] text-[#6B7280] mt-1 leading-relaxed">
                    {srv.desc}
                  </p>
                </div>
                <a
                  href="#download"
                  className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold text-[#036246] hover:underline w-fit"
                >
                  Open in app <ArrowRight className="w-3 h-3" />
                </a>
              </div>
            </div>
          ))}
        </div>
        </section>
      </SectionFrame>

      {/* ================= DOWNLOAD APP BANNER ================= */}
      <SectionFrame>
        <section
          id="download"
          className="max-w-[1128px] mx-auto px-5 sm:px-8 lg:px-10 py-10"
        >
        <div className="relative rounded-[24px] overflow-hidden bg-[#DCE8EB] pt-10 sm:pt-12 pb-5 sm:pb-6 px-6 sm:px-10 border border-[#036246]/10">
          <img
            src={downloadBannerBgImg}
            alt="Customers exploring Ecohomely app"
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
              <h2 className="text-2xl sm:text-[34px] font-bold tracking-tight text-[#111827] leading-[1.16] max-w-[290px]">
                Download the
                <br />
                ecohomely
                <br />
                customer app
              </h2>
            </div>

            <div className="max-w-[285px]">
              <p className="text-xs text-[#374151] leading-relaxed">
                Book services with just a few taps, manage appointments, and
                track your service history all in one place.
              </p>

              <StoreDownloadButtons />
            </div>
          </div>

          <div
            ref={phoneTrackRef}
            onScroll={syncShowcaseScroll}
            className="relative z-10 mt-10 sm:mt-12 grid grid-flow-col auto-cols-[calc((100%_-_0.75rem)/2)] items-end gap-3 overflow-x-auto scroll-smooth snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:auto-cols-[calc((100%_-_1.5rem)/3)] lg:grid-flow-row lg:auto-cols-auto lg:grid-cols-5 lg:gap-4 lg:overflow-visible"
          >
            {visibleShowcaseScreens.map((screen, index) => (
              <div
                key={`${screen.alt}-${index}`}
                className="snap-start flex justify-center items-end"
              >
                <img
                  src={screen.src}
                  alt={screen.alt}
                  className="w-full max-w-[195px] h-auto object-contain object-bottom drop-shadow-xl select-none"
                />
              </div>
            ))}
          </div>

          <div className="relative z-10 mt-3 flex justify-end">
            <div className="inline-flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => goToShowcaseSlide(-1)}
                disabled={activeSlide === 0}
                aria-label="Previous app screens"
                className="flex h-6 w-6 items-center justify-center rounded-full bg-white/85 text-[#111827] shadow-xs transition hover:bg-white active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => goToShowcaseSlide(1)}
                disabled={
                  isDesktop
                    ? activeSlide === appShowcaseScreens.length - 1
                    : atScrollEnd
                }
                aria-label="Next app screens"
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
