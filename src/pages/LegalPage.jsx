import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import SectionFrame from "../components/SectionFrame";
import HeroPatternOverlay from "../components/HeroPatternOverlay";
import YourNeedsYourChoiceBanner from "../components/YourNeedsYourChoiceBanner";
import Footer from "../components/Footer";

const privacySections = [
  {
    id: "info-collect",
    navLabel: "Information we collect",
    title: "Information We Collect",
    body: "When you use Ecohomely, we collect account details you provide (such as your name, phone number, and email), booking details (service type, address, schedule, and preferences), and basic device or usage logs. This information helps us operate the Ecohomely app, connect you with verified local professionals, and keep your account secure.",
  },
  {
    id: "how-we-use",
    navLabel: "How we use information",
    title: "How We Use Information",
    body: "We use your information to deliver and improve our services, match you with the right professionals, send booking updates and support messages, process requests, prevent fraud, and maintain a safe, reliable experience for customers and service partners.",
  },
  {
    id: "sharing-choices",
    navLabel: "Sharing & your choices",
    title: "Sharing & Your Choices",
    body: "We only share the details a service professional needs to complete your booking, such as your contact information, service address, and job instructions. You can review and update your information, manage communication preferences, and contact us anytime to ask about your privacy choices.",
  },
  {
    id: "contact-questions",
    navLabel: "Contact for questions",
    title: "Contact For Questions",
    body: "Questions about privacy? Email privacy@ecohomely.com or write to Ecohomely Legal Team, Visakhapatnam, Andhra Pradesh 530048.",
  },
];

const termsSections = [
  {
    id: "terms-using",
    title: "Using Ecohomely",
    body: "By accessing or using the Ecohomely website and mobile app, you agree to use the platform lawfully, provide accurate information, and keep your account details up to date. These terms help keep the experience safe and fair for everyone.",
  },
  {
    id: "terms-bookings",
    title: "Bookings & Independent Professionals",
    body: "Ecohomely connects households with verified independent service professionals for cleaning, repairs, maintenance, and home care. Service professionals are responsible for the work they provide, while Ecohomely supports discovery, booking, and communication.",
  },
  {
    id: "terms-payments",
    title: "Pricing, Cancellations & Payments",
    body: "Pricing and key booking details are shown before you confirm a service. Cancellation, rescheduling, and refund eligibility may depend on the timing of your request and the service category. Final policy text will be published by the Ecohomely legal team.",
  },
  {
    id: "terms-contact",
    title: "Contact",
    body: "For questions about these terms, contact support@ecohomely.com or write to Ecohomely Legal Team, Visakhapatnam, Andhra Pradesh 530048.",
  },
];

function NavPill({ active, onClick, children, subtle = false, className = "" }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={active ? "true" : undefined}
      className={`shrink-0 cursor-pointer rounded-md px-4 py-3 text-left text-sm font-medium transition-colors duration-200 ${
        active
          ? "bg-[#11693E] text-white shadow-sm"
          : subtle
            ? "bg-[#F3F5F4] text-[#4B5563] hover:bg-[#E5E9E7] hover:text-[#111827]"
            : "bg-[#F3F5F4] text-[#374151] hover:bg-[#E5E9E7]"
      } ${className}`}
    >
      {children}
    </button>
  );
}

export default function LegalPage() {
  const [activeTab, setActiveTab] = useState("privacy");
  const [activeSection, setActiveSection] = useState(null);
  const isScrollingRef = useRef(false);
  const scrollTimerRef = useRef(null);

  const scrollToSection = (id) => {
    setActiveTab("privacy");
    setActiveSection(id);
    isScrollingRef.current = true;
    window.clearTimeout(scrollTimerRef.current);

    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    scrollTimerRef.current = window.setTimeout(() => {
      isScrollingRef.current = false;
      setActiveSection(id);
    }, 600);
  };

  useEffect(() => {
    if (activeTab !== "privacy") {
      setActiveSection(null);
      return undefined;
    }

    const sections = privacySections
      .map((section) => document.getElementById(section.id))
      .filter(Boolean);

    if (sections.length === 0) return undefined;

    const updateFromScroll = () => {
      if (isScrollingRef.current) return;
      const probe = window.innerHeight * 0.3;
      let current = null;
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= probe) {
          current = section.id;
        }
      }
      setActiveSection(current);
    };

    let frame = 0;
    const onScroll = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(updateFromScroll);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [activeTab]);

  useEffect(() => () => window.clearTimeout(scrollTimerRef.current), []);

  const isPrivacyActive = activeTab === "privacy" && activeSection === null;
  const isTermsActive = activeTab === "terms" && activeSection === null;

  return (
    <div
      className="flex min-h-screen flex-col bg-[#FAFAFA] text-[#111827]"
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      <Navbar downloadHref="#your-needs" />

      {/* Legal hero */}
      <SectionFrame>
        <section className="w-full bg-white">
          <div className="mx-auto max-w-[1440px] px-4 py-4 sm:px-8 sm:py-5 lg:px-14">
            <div
              className="relative flex min-h-[320px] flex-col items-center justify-center overflow-hidden rounded-[22px] px-6 py-14 text-center text-white shadow-sm sm:px-12 sm:py-16 lg:min-h-[420px] lg:rounded-[28px] lg:px-16"
              style={{
                backgroundColor: "#045D43",
                backgroundImage: `
                  radial-gradient(ellipse 56% 64% at 50% 52%, rgba(196, 214, 58, 0.44) 0%, rgba(105, 168, 56, 0.24) 42%, rgba(4, 93, 67, 0) 76%),
                  linear-gradient(135deg, #034E38 0%, #05694B 52%, #024430 100%)
                `,
              }}
            >
              <HeroPatternOverlay />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full border border-white/10"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -left-10 h-72 w-72 rounded-full border border-white/10"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(circle at 50% 54%, rgba(255, 246, 41, 0.18) 0%, rgba(255, 246, 41, 0) 62%)",
                }}
              />

              <div className="relative z-10 mx-auto flex max-w-[760px] flex-col items-center">
                <p className="text-xs font-semibold tracking-wide text-[#D9E85C] sm:text-sm">
                  <Link to="/" className="transition-colors hover:text-[#eef58f]">
                    Footer
                  </Link>
                  <span className="mx-2 text-[#D9E85C]/80">/</span>
                  <span>Legal</span>
                </p>

                <h1
                  className="mt-5 uppercase text-white text-[28px] sm:text-[36px] lg:text-[52px] leading-[34px] sm:leading-[44px] lg:leading-[62px]"
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontWeight: 700,
                    letterSpacing: "0%",
                    textAlign: "center",
                    textTransform: "uppercase",
                    textDecoration: "underline",
                    textDecorationStyle: "solid",
                    textDecorationOffset: "0%",
                    textDecorationThickness: "0%",
                    textDecorationSkipInk: "auto",
                  }}
                >
                  <span className="inline-block border-b-2 border-white/90 pb-2">
                    Privacy Policy &amp; Terms
                  </span>
                </h1>

                <p className="mt-5 max-w-[520px] text-sm leading-relaxed text-[#E2F1E8] sm:text-base">
                  Plain, readable legal pages. Final text comes from the
                  Ecohomely legal team.
                </p>

                <p className="mt-5 text-xs font-medium text-[#D7E8C6] sm:text-sm">
                  Last updated: 11/28/2026
                </p>
              </div>
            </div>
          </div>
        </section>
      </SectionFrame>

      {/* Main legal content */}
      <SectionFrame>
        <main className="w-full bg-white">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
              {/* Sidebar / mobile tabs */}
              <aside className="lg:col-span-4">
                <div className="lg:sticky lg:top-24">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#6B7280]">
                    Legal documents
                  </p>

                  {/* Mobile: horizontal scrollable pills */}
                  <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0">
                    <NavPill
                      active={isPrivacyActive}
                      onClick={() => {
                        setActiveTab("privacy");
                        setActiveSection(null);
                      }}
                      className="lg:w-full"
                    >
                      Privacy Policy
                    </NavPill>
                    <NavPill
                      active={isTermsActive}
                      onClick={() => {
                        setActiveTab("terms");
                        setActiveSection(null);
                      }}
                      className="lg:w-full"
                    >
                      Terms of Service
                    </NavPill>

                    {/* Sub-items: visible as pills on mobile only when privacy tab active */}
                    {activeTab === "privacy" &&
                      privacySections.map((item) => (
                        <NavPill
                          key={item.id}
                          active={activeSection === item.id}
                          subtle
                          onClick={() => scrollToSection(item.id)}
                          className="lg:hidden"
                        >
                          {item.navLabel}
                        </NavPill>
                      ))}
                  </div>

                  {/* Desktop sub-items */}
                  {activeTab === "privacy" && (
                    <div className="mt-2 hidden space-y-2 lg:block">
                      {privacySections.map((item) => (
                        <NavPill
                          key={item.id}
                          active={activeSection === item.id}
                          subtle
                          onClick={() => scrollToSection(item.id)}
                          className="w-full"
                        >
                          {item.navLabel}
                        </NavPill>
                      ))}
                    </div>
                  )}
                </div>
              </aside>

              {/* Document body */}
              <div className="min-w-0 lg:col-span-8">
                {activeTab === "privacy" ? (
                  <article aria-labelledby="privacy-policy-title">
                    <p className="text-sm font-semibold uppercase tracking-[0.12em] text-[#11693E]">
                      Legal
                    </p>
                    <h2
                      id="privacy-policy-title"
                      className="mt-2 text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl"
                    >
                      Privacy Policy
                    </h2>
                    <p className="mt-4 max-w-2xl text-sm leading-relaxed text-gray-600 sm:text-[15px]">
                      This page explains how Ecohomely collects, uses, and
                      protects your information when you use our website and app
                      to book trusted home services.
                    </p>

                    <div className="mt-10 space-y-10">
                      {privacySections.map((item, index) => (
                        <section
                          key={item.id}
                          id={item.id}
                          className="scroll-mt-28 border-b border-gray-100 pb-10 last:border-b-0 last:pb-0"
                        >
                          <div className="flex items-start gap-4">
                            <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#EEF7F2] text-xs font-semibold text-[#11693E]">
                              {index + 1}
                            </span>
                            <div>
                              <h3 className="text-base font-semibold text-gray-900 sm:text-lg">
                                {item.title}
                              </h3>
                              <p className="mt-3 text-sm leading-7 text-gray-600 sm:text-[15px]">
                                {item.id === "contact-questions" ? (
                                  <>
                                    Questions about privacy? Email{" "}
                                    <a
                                      href="mailto:privacy@ecohomely.com"
                                      className="font-medium text-[#11693E] underline decoration-[#11693E]/30 underline-offset-4 hover:decoration-[#11693E]"
                                    >
                                      privacy@ecohomely.com
                                    </a>{" "}
                                    or write to Ecohomely Legal Team,
                                    Visakhapatnam, Andhra Pradesh 530048.
                                  </>
                                ) : (
                                  item.body
                                )}
                              </p>
                            </div>
                          </div>
                        </section>
                      ))}
                    </div>
                  </article>
                ) : (
                  <article aria-labelledby="terms-title">
                    <p className="text-sm font-semibold uppercase tracking-[0.12em] text-[#11693E]">
                      Legal
                    </p>
                    <h2
                      id="terms-title"
                      className="mt-2 text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl"
                    >
                      Terms of Service
                    </h2>
                    <p className="mt-4 max-w-2xl text-sm leading-relaxed text-gray-600 sm:text-[15px]">
                      These terms outline the basic rules for using Ecohomely.
                      The full legal version will be provided by the Ecohomely
                      legal team.
                    </p>

                    <div className="mt-10 space-y-10">
                      {termsSections.map((item, index) => (
                        <section
                          key={item.id}
                          className="border-b border-gray-100 pb-10 last:border-b-0 last:pb-0"
                        >
                          <div className="flex items-start gap-4">
                            <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#EEF7F2] text-xs font-semibold text-[#11693E]">
                              {index + 1}
                            </span>
                            <div>
                              <h3 className="text-base font-semibold text-gray-900 sm:text-lg">
                                {item.title}
                              </h3>
                              <p className="mt-3 text-sm leading-7 text-gray-600 sm:text-[15px]">
                                {item.id === "terms-contact" ? (
                                  <>
                                    For questions about these terms, contact{" "}
                                    <a
                                      href="mailto:support@ecohomely.com"
                                      className="font-medium text-[#11693E] underline decoration-[#11693E]/30 underline-offset-4 hover:decoration-[#11693E]"
                                    >
                                      support@ecohomely.com
                                    </a>{" "}
                                    or write to Ecohomely Legal Team,
                                    Visakhapatnam, Andhra Pradesh 530048.
                                  </>
                                ) : (
                                  item.body
                                )}
                              </p>
                            </div>
                          </div>
                        </section>
                      ))}
                    </div>
                  </article>
                )}
              </div>
            </div>
          </div>
        </main>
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