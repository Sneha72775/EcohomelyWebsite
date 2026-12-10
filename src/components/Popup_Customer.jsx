import { useEffect } from "react";

/* ------------------------------------------------------------------ */
/* OpenAppPopup                                                        */
/* "Open Ecohomely App" store-choice popup (Figma: Popup_Customer /    */
/* Popup_Professional). Blurs the page behind it and shows a frosted   */
/* glass card with a role chip, title, and two store buttons.          */
/*                                                                     */
/* Usage:                                                              */
/*   const [popup, setPopup] = useState(null); // "Customer" | ...     */
/*   <button onClick={() => setPopup("Customer")}>Download App</button>*/
/*   <OpenAppPopup                                                     */
/*     open={!!popup}                                                  */
/*     audience={popup}                                                */
/*     onClose={() => setPopup(null)}                                  */
/*   />                                                                */
/* ------------------------------------------------------------------ */

function ArrowCircle({ className = "" }) {
  return (
    <span
      aria-hidden="true"
      className={`grid h-6 w-6 shrink-0 place-items-center rounded-full ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        className="h-3.5 w-3.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </span>
  );
}

const STORE_LINKS = {
  Customer: {
    play: "https://play.google.com/store/apps/details?id=com.ecohomely.customer",
    appStore: "https://apps.apple.com/app/ecohomely-customer",
  },
  Professional: {
    play: "https://play.google.com/store/apps/details?id=com.ecohomely.professional",
    appStore: "https://apps.apple.com/app/ecohomely-professional",
  },
};

export default function OpenAppPopup({
  open,
  onClose,
  audience = "Customer",
  playStoreUrl,
  appStoreUrl,
}) {
  const links = STORE_LINKS[audience] ?? STORE_LINKS.Customer;
  const playHref = playStoreUrl ?? links.play;
  const appStoreHref = appStoreUrl ?? links.appStore;

  // Close on Escape and lock page scroll while open
  useEffect(() => {
    if (!open) return undefined;

    const handleKey = (event) => {
      if (event.key === "Escape") onClose?.();
    };
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      role="presentation"
    >
      {/* Blurred, slightly dimmed page behind the popup */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="absolute inset-0 bg-[#1F2A24]/25 backdrop-blur-[10px]"
      />

      {/* Frosted glass card */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="open-app-title"
        className="relative w-full max-w-[614px] overflow-hidden rounded-[24px] border border-white/60 bg-[linear-gradient(135deg,rgba(255,255,255,0.78)_0%,rgba(236,244,240,0.72)_55%,rgba(224,236,230,0.7)_100%)] px-6 pb-8 pt-7 text-center shadow-[0_24px_60px_rgba(17,24,39,0.22)] backdrop-blur-xl sm:px-10 sm:pb-10 sm:pt-8"
      >
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 grid h-8 w-8 place-items-center rounded-full bg-white text-[#374151] shadow-sm transition hover:bg-[#F3F4F6] hover:text-[#111827] sm:right-5 sm:top-5"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>

        {/* Audience chip */}
        <span className="inline-flex items-center rounded-full border border-[#D1D5DB] bg-white/70 px-4 py-1 text-[13px] font-medium text-[#374151]">
          {audience}
        </span>

        <h2
          id="open-app-title"
          className="font-jakarta mt-4 text-[30px] font-semibold leading-tight tracking-[-0.02em] text-[#111827] sm:text-[40px]"
        >
          Open Ecohomely App
        </h2>

        <p className="mt-2 text-[14px] text-[#4B5563] sm:text-[16px]">
          We couldn&rsquo;t detect your device. Choose your store:
        </p>

        {/* Store buttons */}
        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:mt-7 sm:flex-row sm:gap-4">
          <a
            href={playHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-[56px] w-full items-center justify-center gap-3 rounded-full bg-[#111111] pl-6 pr-3 text-[15px] font-semibold text-white shadow-[0_8px_20px_rgba(0,0,0,0.25)] transition hover:-translate-y-0.5 hover:bg-black sm:w-auto"
          >
            <span>Open in Google Play</span>
            <ArrowCircle className="bg-white text-[#111111]" />
          </a>

          <a
            href={appStoreHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-[56px] w-full items-center justify-center gap-3 rounded-full bg-[linear-gradient(180deg,#FDD835_0%,#FBC02D_100%)] pl-6 pr-3 text-[15px] font-semibold text-[#111827] shadow-[0_8px_20px_rgba(251,192,45,0.35)] transition hover:-translate-y-0.5 hover:brightness-105 sm:w-auto"
          >
            <span>Open in App Store</span>
            <ArrowCircle className="bg-[#111827] text-white" />
          </a>
        </div>
      </div>
    </div>
  );
}
