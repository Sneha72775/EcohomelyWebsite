import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import ecohomelyIcon from "../assets/Eco.png";
import electricianPhoto from "../assets/IMG1.png";
import cleaningPhoto from "../assets/IMG.png";
import carpenterPhoto from "../assets/IMG4.png";

const faqs = [
  {
    question: "How does Ecohomely work?",
    answer:
      "Ecohomely connects you with verified local service professionals. Simply download our app, search for the service you need, browse through professionals, and book directly through the app. You can chat with professionals, see their ratings, and schedule services at your convenience.",
  },
  {
    question: "How are professionals verified?",
    answer:
      "Every professional goes through an identity check, skill assessment, and background verification before joining. We also monitor ratings and reviews so you can book with confidence.",
  },
  {
    question: "How much does it cost to use Ecohomely?",
    answer:
      "Browsing and booking on Ecohomely is free. You only pay for the service you book, and prices are shown upfront before you confirm — no hidden charges.",
  },
  {
    question: "Do you charge commission from professionals?",
    answer:
      "Yes. Ecohomely charges a small commission on completed bookings. The rate is shared clearly during onboarding, there are no upfront joining fees, and professionals only pay when they earn through the platform.",
  },
  {
    question: "Can I book services on the website?",
    answer:
      "Yes. You can explore services and professional profiles on our website. For instant booking, live chat, and tracked arrival, use the Ecohomely app.",
  },
  {
    question: "What areas do you currently serve?",
    answer:
      "We currently serve Visakhapatnam and surrounding neighbourhoods, with new areas being added regularly as our verified professional network grows.",
  },
  {
    question: "What if I'm not satisfied with the service?",
    answer:
      "If something isn't right, reach out to our support team through the app within 48 hours. We'll help resolve the issue, arrange a re-visit, or discuss a refund where applicable.",
  },
  {
    question: "How do I become a service professional on Ecohomely?",
    answer:
      "Tap “Join as a Professional”, complete your profile, and upload your ID and skill details. Once verified, you can start receiving nearby job requests through the app.",
  },
];

function Photo({ src, alt }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#006B4B] to-[#036246]">
        <span className="text-lg font-black text-white">e</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      className="h-full w-full rounded-full object-cover object-center border-2 border-white"
    />
  );
}

export default function GotSomeQuestions({
  iconSrc = ecohomelyIcon,
  photos = [electricianPhoto, cleaningPhoto, carpenterPhoto],
}) {
  const [openIndex, setOpenIndex] = useState(0);
  const [iconFailed, setIconFailed] = useState(false);

  return (
    <section id="faqs" className="w-full bg-white pb-6 pt-6 lg:pb-8 lg:pt-12">
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-12 lg:px-24">
        <div className="mx-auto w-full max-w-[920px]">
          {/* Header cluster */}
          <div className="mb-10 flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="mb-3 flex items-center gap-2">
                {!iconFailed && iconSrc ? (
                  <img
                    src={iconSrc}
                    alt=""
                    aria-hidden="true"
                    onError={() => setIconFailed(true)}
                    className="site-logo object-contain"
                  />
                ) : (
                  <span className="grid h-4 w-4 shrink-0 place-items-center rounded bg-[#006B4B] text-[10px] font-black text-white">
                    e
                  </span>
                )}
                <p className="text-[13px] font-semibold text-[#111827]">FAQs</p>
              </div>

              <h2
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                className="mb-3 text-[34px] font-bold leading-[42px] tracking-normal text-[#111827] sm:text-[42px] sm:leading-[46px] lg:text-[44px] lg:leading-[48px]"
              >
                <span className="block">Got some</span>
                <span className="block">Questions?</span>
              </h2>

              <p className="max-w-[330px] text-[13.5px] leading-[1.55] text-[#6B7280] sm:text-[14px]">
                Clear answers to help you understand how we work, collaborate,
                and deliver results.
              </p>
            </div>

            {/* Decorative circular photo cluster */}
            <div className="relative mx-auto h-[205px] w-full max-w-[340px] shrink-0 md:mx-0">
              <div className="absolute left-2 top-2 z-10 h-28 w-28 overflow-hidden rounded-full border-2 border-dashed border-[#036246] p-2 shadow-sm">
                <Photo src={photos[0]} alt="Technician working with tools" />
              </div>

              <div className="absolute right-3 top-1 z-10 h-20 w-20 overflow-hidden rounded-full border-2 border-dashed border-[#036246] p-2 shadow-sm">
                <Photo src={photos[1]} alt="Service professional at work" />
              </div>

              <div className="absolute bottom-1 right-2 z-10 h-24 w-24 overflow-hidden rounded-full border-2 border-dashed border-[#036246] p-2 shadow-sm">
                <Photo
                  src={photos[2]}
                  alt="Home repair and woodwork in progress"
                />
              </div>

              <div className="absolute left-[46%] top-[56%] z-20 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-dashed border-[#036246] p-2 shadow-sm">
                <div className="flex h-full w-full items-center justify-center rounded-full bg-[#036246] shadow-xs">
                  {!iconFailed && iconSrc ? (
                    <img
                      src={iconSrc}
                      alt=""
                      aria-hidden="true"
                      onError={() => setIconFailed(true)}
                      className="site-logo h-8 w-8 object-contain brightness-0 invert"
                    />
                  ) : (
                    <span className="text-[26px] font-extrabold leading-none text-white">
                      e
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Accordion */}
          <div className="flex flex-col gap-3.5">
            {faqs.map((faq, index) => {
              const isOpen = index === openIndex;
              const panelId = `faq-panel-${index}`;
              const buttonId = `faq-button-${index}`;

              return (
                <div
                  key={faq.question}
                  className={`rounded-[14px] transition-all duration-200 ${
                    isOpen
                      ? "border border-[#036246] bg-[#036246] px-6 py-5 text-white shadow-[0_12px_28px_rgba(3,98,70,0.18)]"
                      : "border border-[#E5E7EB] bg-white px-6 py-4 text-[#111827] shadow-[0_2px_8px_rgba(17,24,39,0.02)] hover:border-[#CBD5E1]"
                  }`}
                >
                  <button
                    type="button"
                    id={buttonId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                    className="flex w-full items-center justify-between gap-4 text-left"
                  >
                    <span
                      className={`leading-snug ${
                        isOpen
                          ? "text-[15px] font-bold text-white sm:text-[16px]"
                          : "text-[14px] font-semibold text-[#111827] sm:text-[15px]"
                      }`}
                    >
                      {faq.question}
                    </span>
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
                        isOpen
                          ? "bg-white text-[#036246]"
                          : "bg-[#006B4B] text-white"
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="h-3.5 w-3.5 stroke-[2.5]" />
                      ) : (
                        <Plus className="h-3.5 w-3.5 stroke-[2.5]" />
                      )}
                    </span>
                  </button>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className={`grid transition-all duration-300 ease-in-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p
                        className={`mt-3 max-w-[780px] text-[13px] leading-[1.6] sm:text-[13.5px] ${
                          isOpen ? "text-white/90" : "text-[#374151]"
                        }`}
                      >
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}