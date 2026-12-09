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

const heroBreadcrumbFontStyle = {
  fontFamily: "var(--Font-Family-Body, 'Plus Jakarta Sans', sans-serif)",
  fontWeight: 'var(--Weight-Medium, 500)',
  fontStyle: 'normal',
  fontSize: 'var(--Size-Body-2xl, 24px)',
  lineHeight: 'var(--Line-Height-Body-2xl, 28px)',
  letterSpacing: 'var(--Letter-Spacing-None, 0px)',
  textAlign: 'center',
};

const heroHeadingFontStyle = {
  fontFamily: "'Plus Jakarta Sans', sans-serif",
  fontWeight: 700,
  fontSize: "52px",
  lineHeight: "62px",
  letterSpacing: "0%",
  textAlign: "center",
  textTransform: "uppercase",
  textDecoration: "underline",
  textDecorationStyle: "solid",
  textDecorationOffset: "0%",
  textDecorationThickness: "0%",
  textDecorationSkipInk: "auto",
};

const heroSubtitleFontStyle = {
  fontFamily: "var(--Font-Family-Body, 'Plus Jakarta Sans', sans-serif)",
  fontWeight: 'var(--Weight-Medium, 500)',
  fontStyle: 'normal',
  fontSize: 'var(--Size-Body-2xl, 24px)',
  lineHeight: 'var(--Line-Height-Body-2xl, 28px)',
  letterSpacing: 'var(--Letter-Spacing-None, 0px)',
  textAlign: 'center',
};

const sectionTagFontStyle = {
  fontFamily: "var(--Font-Family-Body, 'Plus Jakarta Sans', sans-serif)",
  fontWeight: 'var(--Weight-Medium, 500)',
  fontStyle: 'normal',
  fontSize: 'var(--Size-Body-2xl, 24px)',
  lineHeight: 'var(--Line-Height-Body-2xl, 28px)',
  letterSpacing: 'var(--Letter-Spacing-None, 0px)',
};

const sectionHeadingFontStyle = {
  fontFamily: "'Plus Jakarta Sans', sans-serif",
  fontWeight: 700,
  fontStyle: 'normal',
  fontSize: '44px',
  lineHeight: '47px',
  letterSpacing: 'var(--Letter-Spacing-Mini, -0.02em)',
};

const contactTagFontStyle = {
  fontFamily: "var(--Font-Family-Body, 'Plus Jakarta Sans', sans-serif)",
  fontWeight: 'var(--Weight-Medium, 500)',
  fontStyle: 'normal',
  fontSize: 'var(--Size-Body-2xl, 24px)',
  lineHeight: 'var(--Line-Height-Body-2xl, 28px)',
  letterSpacing: 'var(--Letter-Spacing-None, 0px)',
};

const contactHeadingFontStyle = {
  fontFamily: "'Plus Jakarta Sans', sans-serif",
  fontWeight: 700,
  fontStyle: 'normal',
  fontSize: '44px',
  lineHeight: '47px',
  letterSpacing: '0%',
  maxWidth: '618px',
};

const topicTitleFontStyle = {
  fontFamily: "var(--Font-Family-Heading, 'Plus Jakarta Sans', sans-serif)",
  fontWeight: 600,
  fontStyle: 'normal',
  fontSize: 'var(--Size-Heading-Four, 20px)',
  lineHeight: 'var(--Line-Height-Heading-Four, 1.3)',
  letterSpacing: 'var(--Letter-Spacing-Mini, -0.02em)',
};

const topicDescFontStyle = {
  fontFamily: "var(--Font-Family-Body, 'Plus Jakarta Sans', sans-serif)",
  fontWeight: 'var(--Weight-Regular, 400)',
  fontStyle: 'normal',
  fontSize: 'var(--Size-Text-lg, 18px)',
  lineHeight: 'var(--Line-Height-Body-lg, 1.5)',
  letterSpacing: 'var(--Letter-Spacing-None, 0px)',
};

const openInAppFontStyle = {
  fontFamily: "var(--Font-Family-Body, 'Plus Jakarta Sans', sans-serif)",
  fontWeight: 'var(--Weight-Semibold, 600)',
  fontStyle: 'normal',
  fontSize: 'var(--Size-Text-lg, 18px)',
  lineHeight: 'var(--Line-Height-Body-lg, 1.5)',
  letterSpacing: 'var(--Letter-Spacing-None, 0px)',
};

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

            <div className="relative z-10 max-w-[780px] mx-auto flex flex-col items-center">
              <p style={heroBreadcrumbFontStyle} className="text-white/90 mb-3">
                Home <span className="mx-1.5 text-[#E8D848] font-semibold">//</span>{' '}
                <span className="text-[#E8D848]">Support &amp; Faq</span>
              </p>

              <h1 style={heroHeadingFontStyle} className="text-white">
                <span className="inline-block border-b-2 border-white/90 pb-2">
                  WE ARE HERE TO HELP
                </span>
              </h1>

              <p style={heroSubtitleFontStyle} className="mt-3.5 text-white/90 max-w-[660px] mx-auto">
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
            <SectionTag label="8 services" style={sectionTagFontStyle} />
            <h2
              style={sectionHeadingFontStyle}
              className="mt-2 text-[#111827]"
            >
              Repairs &amp; Maintenance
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
                  <h3 style={topicTitleFontStyle} className="text-[#111827]">
                    {topic.title}
                  </h3>
                  <p style={topicDescFontStyle} className="mt-1.5 text-[#6B7280]">
                    {topic.desc}
                  </p>
                </div>

                <a
                  href="#your-needs"
                  style={openInAppFontStyle}
                  className="mt-4 inline-flex items-center gap-1.5 text-[#036246] hover:underline w-fit"
                >
                  <span>Open in app</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            ))}
          </div>
        </section>
      </SectionFrame>

      {/* ================= CONTACT US ================= */}
      <SectionFrame>
        <ContactUs
          tagLabel="Contact Us"
          tagStyle={contactTagFontStyle}
          headingText={'Contact us for &\nprofessional services in vizag'}
          headingStyle={contactHeadingFontStyle}
        />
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