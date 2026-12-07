import { ArrowRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import SectionFrame from '../components/SectionFrame';
import HeroPatternOverlay from '../components/HeroPatternOverlay';
import ContactUs from '../components/ContactUs';
import YourNeedsYourChoiceBanner from '../components/YourNeedsYourChoiceBanner';
import Footer from '../components/Footer';
import {
  HowItWorksFaqSection,
  SectionTag,
} from '../components/howItWorks/HowItWorksShared';

const supportTopics = [
  {
    title: 'App Sign-Up',
    desc: 'Creating & verifying your account',
  },
  {
    title: 'Professional Verification',
    desc: 'Documents & approval questions',
  },
  {
    title: 'Service Problems',
    desc: 'Something wrong with a job? Start here',
  },
  {
    title: 'Your Account',
    desc: 'Profile, settings & bookings',
  },
  {
    title: 'Technical Issues',
    desc: 'App not working as expected',
  },
  {
    title: 'Feedback',
    desc: 'Ideas that make Ecohomely better',
  },
  {
    title: 'Report An Issue',
    desc: 'Safety concerns or rule violations',
  },
];

export default function SupportAndFaqPage() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#111827] font-['Plus_Jakarta_Sans',sans-serif] antialiased selection:bg-[#036246] selection:text-white">
      <Navbar activeHref="/support" downloadHref="#your-needs" />

      {/* ================= HERO BANNER ================= */}
      <SectionFrame>
        <section className="mx-auto w-full max-w-[1440px] px-4 py-4 sm:px-8 sm:py-5 lg:px-14">
        <div
          className="relative overflow-hidden rounded-[22px] lg:rounded-[28px] px-6 sm:px-10 py-14 sm:py-20 flex flex-col items-center justify-center text-center text-white shadow-sm"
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

          <div className="relative z-10 max-w-[760px] mx-auto flex flex-col items-center">
            <p className="text-[11px] sm:text-xs font-medium text-white/90 mb-3 tracking-wide">
              Home <span className="mx-1.5 text-[#E8D848] font-semibold">//</span>{' '}
              Support &amp; Faq
            </p>

            <h1 className="text-3xl sm:text-[42px] md:text-[46px] font-extrabold uppercase tracking-tight leading-[1.14] text-white">
              WE ARE HERE TO HELP
            </h1>

            <p className="mt-3.5 text-xs sm:text-[13px] text-white/90 max-w-md mx-auto leading-relaxed font-normal">
              Find an answer below, or talk to a human — by email, WhatsApp,
              or the form on this page.
            </p>
          </div>
        </div>
        </section>
      </SectionFrame>

      {/* ================= SUPPORT TOPICS ================= */}
      <SectionFrame>
        <section className="max-w-[1128px] mx-auto px-5 sm:px-8 lg:px-10 pt-14 pb-6 bg-white">
        <div className="mb-7">
          <SectionTag label="Support Topics" />
          <h2 className="text-2xl sm:text-[32px] font-bold tracking-tight text-[#111827] leading-tight">
            How can we help you?
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {supportTopics.map((topic) => (
            <div
              key={topic.title}
              className="rounded-xl border border-[#036246]/12 p-5 flex flex-col justify-between transition-colors hover:border-[#036246]/35"
              style={{
                backgroundColor:
                  'var(--Primary-Brand-Green-green-25, #03624614)',
              }}
            >
              <div>
                <h3 className="text-sm font-bold text-[#111827]">
                  {topic.title}
                </h3>
                <p className="mt-1 text-xs text-[#6B7280] leading-relaxed">
                  {topic.desc}
                </p>
              </div>

              <a
                href="#your-needs"
                className="mt-4 inline-flex items-center gap-1 text-[11px] font-semibold text-[#036246] hover:underline w-fit"
              >
                Open in app <ArrowRight className="w-3 h-3" />
              </a>
            </div>
          ))}
        </div>
        </section>
      </SectionFrame>

      {/* ================= CONTACT US ================= */}
      <SectionFrame>
        <ContactUs />
      </SectionFrame>

      {/* ================= FAQ ================= */}
      <SectionFrame>
        <HowItWorksFaqSection />
      </SectionFrame>

      {/* ================= DOWNLOAD BANNER & FOOTER ================= */}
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
