import { useEffect, useRef, useState } from "react";
import {
  Mail,
  MapPin,
  Clock,
  MessageSquare,
  X,
  Send,
  CheckCircle2,
} from "lucide-react";
import ecohomelyIcon from "../assets/Eco.png";

/* ------------------------------------------------------------------ */
/* Icons                                                               */
/* ------------------------------------------------------------------ */

function WhatsAppIcon({ className = "h-5 w-5" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347Z" />
      <path d="M12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.88 11.88 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.892a11.82 11.82 0 0 0-3.48-8.413A11.82 11.82 0 0 0 12.05 0Zm0 21.785h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.002-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884Z" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Coded street-map preview                                            */
/* ------------------------------------------------------------------ */

function MapPreview() {
  return (
    <div className="relative h-[270px] w-full overflow-hidden rounded-[14px] border border-[#E5E7EB] bg-[#E8EFEA] shadow-sm sm:h-[290px]">
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 600 300"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <rect width="600" height="300" fill="#E8EFEA" />

        {/* Green park / land blocks */}
        <g fill="#D3E9DD">
          <rect x="44" y="128" width="110" height="66" rx="8" />
          <rect x="470" y="36" width="104" height="74" rx="8" />
          <rect x="252" y="214" width="126" height="78" rx="8" />
          <rect x="28" y="22" width="96" height="54" rx="8" />
          <rect x="330" y="126" width="86" height="58" rx="8" />
        </g>

        {/* Building footprints */}
        <g fill="#DCE7E1">
          <rect x="66" y="146" width="24" height="24" rx="3" />
          <rect x="104" y="146" width="30" height="20" rx="3" />
          <rect x="492" y="56" width="26" height="26" rx="3" />
          <rect x="532" y="56" width="22" height="34" rx="3" />
          <rect x="276" y="238" width="34" height="26" rx="3" />
          <rect x="326" y="238" width="26" height="26" rx="3" />
          <rect x="350" y="146" width="40" height="18" rx="3" />
        </g>

        {/* Water edge */}
        <path d="M600 0 H560 C 548 70 570 140 600 190 Z" fill="#D6E7EE" />

        {/* Primary roads */}
        <g stroke="#FFFFFF" strokeLinecap="round" fill="none">
          <path d="M-20 200 C 110 188 320 212 620 192" strokeWidth="18" />
          <path d="M-20 96 C 150 84 380 112 620 88" strokeWidth="13" />
          <path d="M182 -20 L152 320" strokeWidth="13" />
          <path d="M430 -20 L458 320" strokeWidth="17" />
          <path d="M-20 268 L620 58" strokeWidth="9" />
        </g>

        {/* Secondary roads */}
        <g stroke="#F5FAF7" strokeLinecap="round" fill="none">
          <path d="M-20 150 L620 140" strokeWidth="7" />
          <path d="M300 -20 L296 320" strokeWidth="6" />
          <path d="M-20 244 L620 236" strokeWidth="6" />
          <path d="M60 -20 L86 320" strokeWidth="5" />
        </g>

        {/* Road centre dashes */}
        <g
          stroke="#E0EAE4"
          strokeWidth="1.4"
          strokeDasharray="7 7"
          strokeLinecap="round"
          fill="none"
        >
          <path d="M-20 200 C 110 188 320 212 620 192" />
          <path d="M-20 96 C 150 84 380 112 620 88" />
          <path d="M430 -20 L458 320" />
          <path d="M182 -20 L152 320" />
        </g>

        {/* Road labels */}
        <g
          fill="#7C8F87"
          fontSize="9"
          fontWeight="600"
          fontFamily="inherit"
          letterSpacing="0.06em"
        >
          <text x="96" y="192" transform="rotate(-3 96 192)">
            BEACH ROAD
          </text>
          <text x="360" y="84" transform="rotate(-4 360 84)">
            SIRIPURAM MAIN RD
          </text>
          <text x="452" y="120" transform="rotate(88 452 120)">
            MVP COLONY
          </text>
          <text x="168" y="70" transform="rotate(88 168 70)">
            RESAPUVANIPALEM
          </text>
          <text x="200" y="246" transform="rotate(-14 200 246)">
            IT SEZ ROAD
          </text>
        </g>
      </svg>

      {/* Floating location card */}
      <div className="absolute left-3 top-3 w-[210px] max-w-[calc(100%-1.5rem)] rounded-[10px] border border-black/5 bg-white px-3 py-2.5 shadow-[0_8px_24px_rgba(17,24,39,0.12)]">
        <div className="flex items-start gap-2">
          <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#E6F4EF] text-[#036246]">
            <MapPin className="h-3.5 w-3.5" />
          </span>
          <div className="min-w-0">
            <p className="truncate text-[11px] font-bold text-[#111827]">
              IT Incubation Centre
            </p>
            <p className="mt-0.5 line-clamp-2 text-[9px] leading-[1.4] text-[#6B7280]">
              IT Incubation Centre, Sunrise Start...
            </p>
          </div>
        </div>
        <a
          href="https://maps.google.com/?q=IT+Incubation+Centre+Visakhapatnam"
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

      {/* Red centre marker */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <span className="absolute inset-0 -m-4 animate-pulse rounded-full bg-[#E5484D]/20" />
        <span className="relative grid h-9 w-9 place-items-center rounded-full bg-[#E5484D] text-white shadow-[0_8px_20px_rgba(229,72,77,0.45)] ring-4 ring-white/70">
          <MapPin className="h-4 w-4" />
        </span>
        <span className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 bg-[#E5484D]" />
      </div>

      {/* City label */}
      <div className="absolute bottom-3 left-3 rounded-[6px] bg-white/90 px-2 py-1 text-[9px] font-semibold text-[#4B5563] shadow-sm backdrop-blur">
        Visakhapatnam, Andhra Pradesh
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Contact section                                                     */
/* ------------------------------------------------------------------ */

const inputClass =
  "h-11 w-full rounded-[8px] border border-[#E5E7EB] bg-[#FAFAFA] px-3.5 text-[13.5px] text-[#111827] placeholder:text-[#9CA3AF] focus:border-[#036246] focus:bg-white focus:outline-none";

const labelClass = "mb-1.5 block text-[12px] font-semibold text-[#374151]";

const initialChatMessages = [
  { id: "welcome", from: "bot", text: "Hi! 👋 Need help booking a home service in Vizag?" },
];

export default function ContactUs({ iconSrc = ecohomelyIcon }) {
  const [iconFailed, setIconFailed] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState(initialChatMessages);
  const threadRef = useRef(null);
  const nextMessageId = useRef(1);

  useEffect(() => {
    if (threadRef.current) {
      threadRef.current.scrollTop = threadRef.current.scrollHeight;
    }
  }, [chatMessages, chatOpen]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  const handleSendAnother = () => {
    setFormData({ name: "", email: "", subject: "", message: "" });
    setSubmitted(false);
  };

  const handleChatSend = (event) => {
    event.preventDefault();
    const text = chatInput.trim();
    if (!text) return;

    const id = nextMessageId.current;
    nextMessageId.current += 1;

    setChatMessages((previous) => [
      ...previous,
      { id: `user-${id}`, from: "user", text },
      {
        id: `bot-${id}`,
        from: "bot",
        text: "Thanks for your message! Our support team will reply in a few minutes. For faster help, tap WhatsApp.",
      },
    ]);
    setChatInput("");
  };

  return (
    <section id="contact" className="relative w-full bg-white pb-14 pt-6 lg:pb-20 lg:pt-12">
      <div className="mx-auto flex w-full max-w-[1440px] justify-center px-4 sm:px-8 lg:px-14">
        <div className="relative mx-auto flex w-full max-w-[1128px] flex-col gap-[48px]">
          {/* Header row */}
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="mb-3 flex items-center gap-2">
                {!iconFailed && iconSrc ? (
                  <img
                    src={iconSrc}
                    alt=""
                    aria-hidden="true"
                    onError={() => setIconFailed(true)}
                    className="h-4 w-4 shrink-0 object-contain"
                  />
                ) : (
                  <span className="grid h-4 w-4 shrink-0 place-items-center rounded bg-[#006B4B] text-[10px] font-black text-white">
                    e
                  </span>
                )}
                <p className="text-[13px] font-semibold text-[#111827]">
                  Contact Us
                </p>
              </div>

              <h2 className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#111827] sm:text-[40px] lg:text-[44px]">
                Contact us for &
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
            {/* Left: form card */}
            <div className="lg:col-span-6">
              <div className="rounded-[16px] border border-[#E5E7EB] bg-white p-6 shadow-[0_8px_30px_rgba(17,24,39,0.04)] sm:p-8">
                <h3 className="mb-6 text-[18px] font-bold text-[#111827] sm:text-[20px]">
                  Send us a message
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
                      className="mt-6 inline-flex h-10 items-center justify-center gap-2 rounded-[8px] border border-[#036246] px-4 text-[13px] font-semibold text-[#036246] transition hover:bg-[#E6F4EF] active:scale-[0.99]"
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
                        placeholder="Your full name"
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
                        placeholder="you@example.com"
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
                        placeholder="How can we help?"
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
                        placeholder="Tell us about your service requirement or question..."
                        className="min-h-[120px] w-full resize-y rounded-[8px] border border-[#E5E7EB] bg-[#FAFAFA] p-3.5 text-[13.5px] text-[#111827] placeholder:text-[#9CA3AF] focus:border-[#036246] focus:bg-white focus:outline-none"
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

            {/* Right: contact details + map + floating support stack */}
            <div className="relative flex flex-col gap-6 lg:col-span-6 lg:pt-1">
              <div className="flex flex-col gap-5">
                {/* Email */}
                <div className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E6F4EF] text-[#036246]">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[13px] font-bold text-[#111827]">Email</p>
                    <a
                      href="mailto:contact@ecohomely.com"
                      className="mt-0.5 block text-[12.5px] text-[#4B5563] transition hover:text-[#036246]"
                    >
                      contact@ecohomely.com
                    </a>
                  </div>
                </div>

                {/* Office */}
                <div className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E6F4EF] text-[#036246]">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[13px] font-bold text-[#111827]">Office</p>
                    <p className="mt-0.5 text-[12.5px] leading-[1.45] text-[#4B5563]">
                      IT Incubation Centre, Visakhapatnam, Andhra Pradesh 530045
                    </p>
                  </div>
                </div>

                {/* Working hours */}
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
                      Saturday: 9:00 AM – 4:00 PM
                    </p>
                  </div>
                </div>
              </div>

              {/* Map + floating WhatsApp / Chat stack */}
              <div className="relative w-full">
                <MapPreview />

                <div className="absolute -right-2 bottom-2 z-20 flex flex-col items-end gap-2.5 sm:-right-5">
                  {/* Live chat popover */}
                  {chatOpen && (
                    <div className="mb-2 w-[300px] max-w-[calc(100vw-2rem)] overflow-hidden rounded-[16px] border border-[#E5E7EB] bg-white shadow-[0_20px_50px_rgba(0,0,0,0.16)] sm:w-[320px]">
                      <div className="flex items-center gap-2.5 bg-[#036246] px-3.5 py-3 text-white">
                        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white/15">
                          {!iconFailed && iconSrc ? (
                            <img
                              src={iconSrc}
                              alt=""
                              aria-hidden="true"
                              onError={() => setIconFailed(true)}
                              className="h-4 w-4 object-contain brightness-0 invert"
                            />
                          ) : (
                            <span className="text-[11px] font-black">e</span>
                          )}
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="text-[12.5px] font-bold leading-tight">
                            Ecohomely Support
                          </p>
                          <p className="text-[10px] leading-tight text-white/80">
                            Online • Replies in minutes
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setChatOpen(false)}
                          aria-label="Close live chat"
                          className="grid h-6 w-6 shrink-0 place-items-center rounded-full text-white/80 transition hover:bg-white/10 hover:text-white"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>

                      <div
                        ref={threadRef}
                        className="flex max-h-[210px] min-h-[160px] flex-col gap-2.5 overflow-y-auto bg-[#F8FAFC] p-3.5 text-[12.5px]"
                      >
                        {chatMessages.map((message) => (
                          <div
                            key={message.id}
                            className={
                              message.from === "user"
                                ? "max-w-[85%] self-end rounded-[12px] rounded-tr-[4px] bg-[#036246] px-3 py-2 text-white"
                                : "max-w-[85%] self-start rounded-[12px] rounded-tl-[4px] border border-[#E5E7EB] bg-white px-3 py-2 text-[#374151] shadow-sm"
                            }
                          >
                            {message.text}
                          </div>
                        ))}
                      </div>

                      <form
                        onSubmit={handleChatSend}
                        className="flex items-center gap-2 border-t border-[#E5E7EB] bg-white p-2.5"
                      >
                        <input
                          type="text"
                          value={chatInput}
                          onChange={(event) => setChatInput(event.target.value)}
                          placeholder="Type a message..."
                          aria-label="Chat message"
                          className="h-9 min-w-0 flex-1 rounded-[8px] border border-[#E5E7EB] bg-[#FAFAFA] px-2.5 text-[12.5px] text-[#111827] placeholder:text-[#9CA3AF] focus:border-[#036246] focus:bg-white focus:outline-none"
                        />
                        <button
                          type="submit"
                          aria-label="Send chat message"
                          className="grid h-9 w-9 shrink-0 place-items-center rounded-[8px] bg-[#036246] text-white transition hover:bg-[#024F38]"
                        >
                          <Send className="h-4 w-4" />
                        </button>
                      </form>
                    </div>
                  )}

                  {/* WhatsApp */}
                  <div className="flex items-center gap-2">
                    <span className="rounded-full border border-[#E5E7EB] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#111827] shadow-md">
                      WhatsApp
                    </span>
                    <a
                      href="https://wa.me/919999999999"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Chat on WhatsApp"
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105 hover:bg-[#1EBE5D]"
                    >
                      <WhatsAppIcon className="h-5 w-5" />
                    </a>
                  </div>

                  {/* Chat with us */}
                  <div className="flex items-center gap-2">
                    <span className="rounded-full border border-[#E5E7EB] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#111827] shadow-md">
                      Chat with us
                    </span>
                    <button
                      type="button"
                      onClick={() => setChatOpen((open) => !open)}
                      aria-label="Open live chat"
                      aria-expanded={chatOpen}
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F5C518] text-[#111827] shadow-lg transition hover:scale-105 hover:bg-[#E5B817]"
                    >
                      <MessageSquare className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
