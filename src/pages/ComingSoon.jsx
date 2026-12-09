import { useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, MapPin } from "lucide-react";
import Navbar from "../components/Navbar.jsx";
import SectionFrame from "../components/SectionFrame.jsx";
import HeroPatternOverlay from "../components/HeroPatternOverlay.jsx";
import YourNeedsYourChoiceBanner from "../components/YourNeedsYourChoiceBanner.jsx";
import Footer from "../components/Footer.jsx";

const cities = [
  "Visakhapatnam",
  "Vijayawada",
  "Hyderabad",
  "Bengaluru",
  "Chennai",
  "Other",
];

const initialForm = {
  name: "",
  contact: "",
  city: "Visakhapatnam",
};

function Field({ htmlFor, label, children }) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="mb-2 block text-[12px] font-semibold text-[#4B5563]"
      >
        {label}
      </label>
      {children}
    </div>
  );
}

const inputClass =
  "h-[52px] w-full rounded-[10px] border border-[#E3E5E0] bg-white px-4 text-sm text-[#111827] outline-none transition placeholder:text-[#9CA3AF] focus:border-[#036246] focus:ring-2 focus:ring-[#036246]/15";

export default function ComingSoonPage() {
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);

  const updateField = (key) => (event) => {
    setForm((prev) => ({ ...prev, [key]: event.target.value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  const resetForm = () => {
    setForm(initialForm);
    setSubmitted(false);
  };

  return (
    <div
      className="min-h-screen w-full overflow-x-hidden bg-[#FAFAFA] font-['Plus_Jakarta_Sans',sans-serif] text-[#111827] antialiased selection:bg-[#036246] selection:text-white"
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      <Navbar
        activeHref="/coming-soon"
        downloadHref="#your-needs"
        downloadLabel="Download App"
      />

      <main>
        {/* ================= HERO BANNER ================= */}
        <SectionFrame innerClassName="bg-[#F7F8F6]">
          <section className="mx-auto w-full max-w-[1440px] px-4 py-4 sm:px-8 sm:py-5 lg:px-14">
            <div className="w-full">
              <div
                className="relative flex flex-col items-center justify-center overflow-hidden rounded-[22px] lg:rounded-[28px] px-6 py-14 text-center text-white shadow-sm sm:px-10 sm:py-20"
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
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 54%, rgba(255, 246, 41, 0.18) 0%, rgba(255, 246, 41, 0) 62%)",
                  }}
                />

                <div className="relative z-10 mx-auto flex max-w-[780px] flex-col items-center">
                  <nav
                    aria-label="Breadcrumb"
                    className="mb-3 flex items-center justify-center gap-1.5 text-[11px] font-medium tracking-wide text-white/90 sm:text-xs"
                  >
                    <Link to="/" className="transition-colors hover:text-white">
                      Home
                    </Link>
                    <span
                      aria-hidden="true"
                      className="mx-1 font-semibold text-[#E8D848]"
                    >
                      //
                    </span>
                    <span className="font-semibold text-[#FACC15]">
                      Coming Soon
                    </span>
                  </nav>

                  <h1
                    className="text-white"
                    style={{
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
                    }}
                  >
                    <span className="inline-block border-b-2 border-white/90 pb-2">
                      Something exciting is on its way
                    </span>
                  </h1>

                  <p className="mx-auto mt-3.5 max-w-[540px] text-xs font-normal leading-relaxed text-white/90 sm:text-[13px]">
                    Two big additions are being built for Ecohomely. They are
                    locked until launch — leave your details and we will tell
                    you first.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </SectionFrame>

        {/* ============================================================
            INSTANT SERVICES — Framed card with waitlist form
        ============================================================ */}
        <SectionFrame innerClassName="bg-[#F7F8F6]">
          <section className="w-full px-4 pb-8 pt-10 sm:px-8 sm:pb-10 sm:pt-12 lg:px-14 lg:pb-12 lg:pt-14">
            <div className="mx-auto w-full max-w-[1160px]">
              <div className="rounded-[24px] border border-[#E2E6DF] bg-white px-5 py-8 shadow-[0_6px_30px_rgba(3,98,70,0.04)] sm:px-8 sm:py-9 lg:px-14 lg:py-11">
                {/* Header */}
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                  <h2 className="text-[22px] font-bold leading-tight tracking-tight text-[#111827] sm:text-[26px]">
                    Instant Services
                  </h2>

                  <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#F1D98B] bg-[#FFF8E1] px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.02em] text-[#7A5A00]">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#D99B00] opacity-50" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-[#D99B00]" />
                    </span>
                    Launching in December
                  </span>
                </div>

                {/* Two-column description */}
                <p className="mt-5 max-w-[1060px] text-[13.5px] leading-[1.75] text-[#4B5563] sm:columns-2 sm:gap-12 sm:text-sm">
                  Need a service quickly? We&apos;re building Instant Services so
                  you can connect with a trusted home-service professional in
                  minutes, not days. No browsing, no waiting for a slot — just
                  help when you need it. Stay tuned for the launch; we can&apos;t
                  wait to bring faster home service to your doorstep.
                </p>

                {/* Waitlist form / success */}
                <div id="notify" className="mt-7 scroll-mt-28">
                  {submitted ? (
                    <div
                      role="status"
                      aria-live="polite"
                      className="rounded-[16px] border border-[#036246]/15 bg-[#036246]/[0.05] px-6 py-10 text-center sm:px-10"
                    >
                      <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-[#036246] text-white shadow-[0_8px_20px_rgba(3,98,70,0.25)]">
                        <CheckCircle2 className="h-6 w-6" />
                      </span>
                      <h3 className="mt-4 text-xl font-bold text-[#111827] sm:text-2xl">
                        You&apos;re on the list!
                      </h3>
                      <p className="mx-auto mt-2 max-w-[460px] text-sm leading-relaxed text-[#4B5563]">
                        Thanks{form.name ? `, ${form.name}` : ""}. We&apos;ll get
                        in touch at{" "}
                        <span className="font-semibold text-[#111827]">
                          {form.contact}
                        </span>{" "}
                        as soon as Instant Services launches in {form.city}.
                      </p>
                      <button
                        type="button"
                        onClick={resetForm}
                        className="mt-6 text-[13px] font-semibold text-[#036246] underline underline-offset-4 transition hover:text-[#024e38]"
                      >
                        Add another person
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit}>
                      <div className="grid gap-5">
                        <Field htmlFor="notify-name" label="Name">
                          <input
                            id="notify-name"
                            name="name"
                            type="text"
                            autoComplete="name"
                            required
                            value={form.name}
                            onChange={updateField("name")}
                            placeholder="Your name"
                            className={inputClass}
                          />
                        </Field>

                        <Field htmlFor="notify-contact" label="Phone or Email">
                          <input
                            id="notify-contact"
                            name="contact"
                            type="text"
                            autoComplete="email"
                            required
                            value={form.contact}
                            onChange={updateField("contact")}
                            placeholder="Phone number or email address"
                            className={inputClass}
                          />
                        </Field>

                        <Field htmlFor="notify-city" label="Location">
                          <div className="relative">
                            <MapPin className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9CA3AF]" />
                            <select
                              id="notify-city"
                              name="city"
                              value={form.city}
                              onChange={updateField("city")}
                              className={`${inputClass} cursor-pointer appearance-none pl-11 pr-10`}
                            >
                              {cities.map((city) => (
                                <option key={city} value={city}>
                                  {city}
                                </option>
                              ))}
                            </select>
                            <svg
                              className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7280]"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              aria-hidden="true"
                            >
                              <path d="m6 9 6 6 6-6" />
                            </svg>
                          </div>
                        </Field>
                      </div>

                      <button
                        type="submit"
                        className="mt-6 flex h-[50px] w-full items-center justify-center rounded-[10px] bg-[#FCCC31] px-6 text-sm font-bold text-[#1F2937] transition hover:bg-[#F5C518] active:scale-[0.995]"
                      >
                        Notify Me
                      </button>

                      <p className="mt-3 text-center text-[11px] text-[#9CA3AF]">
                        No spam — just one message when we launch.
                      </p>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </section>
        </SectionFrame>

        {/* ============================================================
            APP BANNER — framed green panel (reused component)
        ============================================================ */}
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