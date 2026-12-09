import { useState } from 'react';
import {
  ArrowRight,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import SectionFrame from '../components/SectionFrame';
import HeroPatternOverlay from '../components/HeroPatternOverlay';
import YourNeedsYourChoiceBanner from '../components/YourNeedsYourChoiceBanner';
import Footer from '../components/Footer';
import {
  HowItWorksFaqSection,
  SectionTag,
} from '../components/howItWorks/HowItWorksShared';
import ecohomelyIcon from '../assets/Eco.png';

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
  fontSize: '52px',
  lineHeight: '62px',
  letterSpacing: '0%',
  textAlign: 'center',
  textTransform: 'uppercase',
  textDecoration: 'underline',
  textDecorationStyle: 'solid',
  textDecorationOffset: '0%',
  textDecorationThickness: '0%',
  textDecorationSkipInk: 'auto',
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

const MAPS_EMBED_URL =
  'https://www.google.com/maps?q=IT+Incubation+Centre,+Visakhapatnam,+Andhra+Pradesh+530045&output=embed';

const MAPS_EXTERNAL_URL =
  'https://www.google.com/maps/search/?api=1&query=IT+Incubation+Centre+Visakhapatnam+Andhra+Pradesh+530045';

const inputClass =
  'h-11 w-full rounded-[8px] border border-[#E2E8E5] bg-[#FFFFFF] px-3.5 text-[13.5px] text-[#111827] placeholder:text-[#9CA3AF] focus:border-[#036246] focus:bg-[#FFFFFF] focus:outline-none';

const labelClass = 'mb-1.5 block text-[12px] font-semibold text-[#1F2937]';

function ContactUsSection() {
  const [iconFailed, setIconFailed] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  const handleSendAnother = () => {
    setFormData({ name: '', email: '', subject: '', message: '' });
    setSubmitted(false);
  };

  return (
    <section
      id="contact"
      className="relative w-full bg-white pb-14 pt-10 lg:pb-20 lg:pt-14"
    >
      <div className="mx-auto flex w-full max-w-[1440px] justify-center px-4 sm:px-8 lg:px-14">
        <div className="relative mx-auto flex w-full max-w-[1128px] flex-col gap-[44px]">
          {/* Header row */}
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="mb-3 flex items-center gap-2">
                {!iconFailed && ecohomelyIcon ? (
                  <img
                    src={ecohomelyIcon}
                    alt=""
                    aria-hidden="true"
                    onError={() => setIconFailed(true)}
                    className="h-5 w-5 object-contain"
                  />
                ) : (
                  <span className="grid h-4 w-4 shrink-0 place-items-center rounded bg-[#006B4B] text-[10px] font-black text-white">
                    e
                  </span>
                )}
                <p style={contactTagFontStyle} className="text-[#111827]">
                  Contact Us
                </p>
              </div>

              <h2 style={contactHeadingFontStyle} className="text-[#111827]">
                Contact us for &amp;
                <br />
                professional services
                <br />
                in vizag
              </h2>
            </div>

            <p className="max-w-[260px] text-[13.5px] leading-[1.5] text-[#6B7280] sm:text-[14px] lg:pb-1">
              We’re here to help with any questions you may have
            </p>
          </div>

          {/* Content grid */}
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left: Send Us a Message form card */}
            <div className="lg:col-span-6">
              <div className="rounded-[16px] border border-[#DCE6E1] bg-[#F4F8F6] p-6 shadow-[0_8px_30px_rgba(3,98,70,0.05)] sm:p-8">
                <h3 className="mb-6 text-[18px] font-bold text-[#111827] sm:text-[20px]">
                  Send Us a Message
                </h3>

                {submitted ? (
                  <div
                    role="status"
                    className="flex flex-col items-center rounded-[12px] border border-[#CDEBDD] bg-[#F0FAF5] px-6 py-10 text-center"
                  >
                    <span className="grid h-12 w-12 place-items-center rounded-full bg-[#036246] text-white shadow-[0_10px_24px_rgba(3,98,70,0.25)]">
                      <CheckCircle2 className="h-6 w-6" />
                    </span>
                    <p className="mt-4 text-[16px] font-bold text-[#111827]">
                      Message sent successfully
                    </p>
                    <p className="mt-1 max-w-[320px] text-[13px] leading-[1.5] text-[#4B5563]">
                      Thanks for reaching out. Our team will get back to you
                      within one business day.
                    </p>
                    <button
                      type="button"
                      onClick={handleSendAnother}
                      className="mt-6 inline-flex h-10 items-center justify-center gap-2 rounded-[8px] border border-[#036246] bg-white px-4 text-[13px] font-semibold text-[#036246] transition hover:bg-[#E6F4EF] active:scale-[0.99]"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <div>
                      <label htmlFor="contact-name" className={labelClass}>
                        Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Type your name"
                        className={inputClass}
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-email" className={labelClass}>
                        Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Type your email"
                        className={inputClass}
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-subject" className={labelClass}>
                        Subject
                      </label>
                      <input
                        id="contact-subject"
                        name="subject"
                        type="text"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="Type your subject"
                        className={inputClass}
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-message" className={labelClass}>
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Type your message"
                        className="min-h-[120px] w-full resize-y rounded-[8px] border border-[#E2E8E5] bg-[#FFFFFF] p-3.5 text-[13.5px] text-[#111827] placeholder:text-[#9CA3AF] focus:border-[#036246] focus:bg-[#FFFFFF] focus:outline-none"
                        required
                      />
                    </div>

                    <button
                      type="submit"
                      className="mt-5 flex h-11 w-full items-center justify-center gap-2 rounded-[8px] bg-[#036246] text-[13.5px] font-semibold text-white shadow-sm transition hover:bg-[#024F38] active:scale-[0.99]"
                    >
                      <Send className="h-4 w-4" />
                      Send Message
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* Right: contact details + map */}
            <div className="flex flex-col gap-6 lg:col-span-6 lg:pt-1">
              <div className="flex flex-col gap-5">
                <div className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E6F4EF] text-[#036246]">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[13px] font-bold text-[#111827]">
                      Email
                    </p>
                    <a
                      href="mailto:contact@ecohomely.com"
                      className="mt-0.5 block text-[12.5px] text-[#4B5563] transition hover:text-[#036246]"
                    >
                      contact@ecohomely.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E6F4EF] text-[#036246]">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[13px] font-bold text-[#111827]">
                      Office
                    </p>
                    <p className="mt-0.5 text-[12.5px] leading-[1.45] text-[#4B5563]">
                      IT Incubation Centre, Visakhapatnam, Andhra Pradesh 530045
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E6F4EF] text-[#036246]">
                    <Clock className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[13px] font-bold text-[#111827]">
                      Working Hours
                    </p>
                    <p className="mt-0.5 text-[12px] leading-[1.45] text-[#4B5563]">
                      Monday – Friday: 9:00 AM – 6:00 PM
                    </p>
                    <p className="text-[12px] leading-[1.45] text-[#4B5563]">
                      Saturday: 10:00 AM – 4:00 PM
                    </p>
                  </div>
                </div>
              </div>

              {/* Map embed with floating card */}
              <div className="relative h-[270px] w-full overflow-hidden rounded-[14px] border border-[#E5E7EB] bg-[#E8EFEA] shadow-sm sm:h-[290px]">
                <iframe
                  title="IT Incubation Centre Visakhapatnam Map"
                  src={MAPS_EMBED_URL}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                  allowFullScreen
                />

                <div className="pointer-events-auto absolute left-3 top-3 z-10 w-[215px] max-w-[calc(100%-1.5rem)] rounded-[10px] border border-black/5 bg-white px-3 py-2.5 shadow-[0_8px_24px_rgba(17,24,39,0.14)]">
                  <div className="flex items-start gap-2">
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#E6F4EF] text-[#036246]">
                      <MapPin className="h-3.5 w-3.5" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-[11px] font-bold text-[#111827]">
                        IT Incubation Centre
                      </p>
                      <p className="mt-0.5 truncate text-[9px] leading-[1.4] text-[#6B7280]">
                        IT Incubation Centre, Sunrise Start...
                      </p>
                    </div>
                  </div>

                  <a
                    href={MAPS_EXTERNAL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-[#F5C518] py-1 pl-2.5 pr-1 text-[9px] font-bold text-[#111827] transition hover:bg-[#EFBB10]"
                  >
                    Open in Maps
                    <span className="grid h-4 w-4 place-items-center rounded-full bg-[#111827] text-white">
                      <svg
                        viewBox="0 0 24 24"
                        className="h-2.5 w-2.5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M7 17 17 7M9 7h8v8" />
                      </svg>
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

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
                Home{' '}
                <span className="mx-1.5 text-[#E8D848] font-semibold">//</span>{' '}
                <span className="text-[#E8D848]">Support &amp; Faq</span>
              </p>

              <h1 style={heroHeadingFontStyle} className="text-white">
                <span className="inline-block border-b-2 border-white/90 pb-2">
                  WE ARE HERE TO HELP
                </span>
              </h1>

              <p
                style={heroSubtitleFontStyle}
                className="mt-3.5 text-white/90 max-w-[660px] mx-auto"
              >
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
            <h2 style={sectionHeadingFontStyle} className="mt-2 text-[#111827]">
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
        <ContactUsSection />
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