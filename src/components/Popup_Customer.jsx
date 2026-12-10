import { useEffect, useId, useRef } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

/* ------------------------------------------------------------------ */
/* Store icons (kept local so the popup has no extra dependencies)     */
/* ------------------------------------------------------------------ */

function GooglePlayIcon({ className = "h-5 w-5" }) {
  return (
    <svg
      className={`shrink-0 ${className}`}
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        fill="#4285F4"
        d="M3.61 1.814 13.793 12 3.61 22.186a1.97 1.97 0 0 1-.61-1.436V3.25c0-.55.23-1.05.61-1.436z"
      />
      <path
        fill="#34A853"
        d="m14.854 13.058 2.927 2.927-11.66 6.647 8.733-9.574z"
      />
      <path
        fill="#FBBC05"
        d="M18.889 12l-2.898 1.652-3.17-3.17 3.17-3.17 2.898 1.652c.83.473.83 2.563 0 3.036z"
      />
      <path
        fill="#EA4335"
        d="m6.121 1.565 11.66 6.647-2.927 2.927-8.733-9.574z"
      />
    </svg>
  );
}

function AppleIcon({ className = "h-5 w-5" }) {
  return (
    <svg
      className={`shrink-0 ${className}`}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M16.37 1.43c0 1.14-.49 2.2-1.27 3.01-.79.82-2.09 1.45-3.15 1.36-.14-1.1.43-2.26 1.2-3.05.86-.9 2.25-1.55 3.22-1.32Zm3.98 15.4c-.55 1.27-.82 1.84-1.53 2.96-.99 1.56-2.39 3.5-4.12 3.51-1.54.02-1.94-1-4.03-.99-2.09.01-2.53 1.01-4.07.99-1.73-.02-3.05-1.77-4.04-3.33C-.72 15.13-.51 9.3 1.55 6.85c1.01-1.2 2.62-1.94 4.13-1.94 1.54 0 2.5.87 3.78.87 1.24 0 2-.87 3.78-.87 1.34 0 2.75.73 3.76 1.99-3.3 1.81-2.77 6.52.35 7.93Z" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Popup                                                               */
/* ------------------------------------------------------------------ */

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function Popup_Customer({
  isOpen = false,
  onClose,
  onGooglePlayClick,
  onAppStoreClick,
  roleLabel = "Customer",
  title = "Open Ecohomely App",
  description = "We couldn’t detect your device or app. Choose your app store below to open Ecohomely.",
  googlePlayLabel = "Open in Google Play",
  appStoreLabel = "Open in App Store",
}) {
  const cardRef = useRef(null);
  const titleId = useId();
  const descriptionId = useId();

  // Keep the latest onClose without re-running the dialog effect on every
  // parent render (which would steal focus back to the card).
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  /* Escape to close + focus trap + scroll lock + focus restore */
  useEffect(() => {
    if (!isOpen) return undefined;

    const previousActiveElement = document.activeElement;
    const card = cardRef.current;

    // Move focus into the dialog so screen readers announce it first.
    card?.focus({ preventScroll: true });

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current?.();
        return;
      }

      if (event.key !== "Tab" || !card) return;

      const focusable = Array.from(
        card.querySelectorAll(FOCUSABLE_SELECTOR),
      ).filter((element) => element.offsetParent !== null);

      if (focusable.length === 0) {
        event.preventDefault();
        card.focus({ preventScroll: true });
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (!card.contains(active)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      } else if (event.shiftKey && (active === first || active === card)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previousActiveElement instanceof HTMLElement) {
        previousActiveElement.focus({ preventScroll: true });
      }
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleBackdropMouseDown = (event) => {
    if (event.target === event.currentTarget) onClose?.();
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center overflow-y-auto bg-[#052E22]/55 p-4 backdrop-blur-[6px] sm:p-6"
      onMouseDown={handleBackdropMouseDown}
    >
      <div
        ref={cardRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        tabIndex={-1}
        className="relative w-full max-w-[560px] rounded-[24px] bg-white px-6 py-8 shadow-[0_28px_80px_-24px_rgba(3,36,27,0.55)] outline-none sm:px-10 sm:py-10"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full text-[#6B7280] transition hover:bg-[#F3F4F6] hover:text-[#111827] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#036246] focus-visible:ring-offset-2 sm:right-5 sm:top-5"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <span className="font-jakarta inline-flex items-center rounded-full bg-[#E6F4EC] px-3 py-1 text-xs font-semibold tracking-wide text-[#036246] ring-1 ring-inset ring-[#036246]/10">
          {roleLabel}
        </span>

        <h2
          id={titleId}
          className="font-jakarta mt-4 text-[26px] font-extrabold leading-[1.15] tracking-[-0.02em] text-[#111827] sm:text-[30px]"
        >
          {title}
        </h2>

        <p
          id={descriptionId}
          className="font-jakarta mt-3 max-w-[420px] text-sm leading-relaxed text-[#4B5563] sm:text-[15px]"
        >
          {description}
        </p>

        <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={onGooglePlayClick}
            className="font-jakarta flex h-12 items-center justify-center gap-2.5 rounded-xl bg-[#191919] px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#036246] focus-visible:ring-offset-2"
          >
            <GooglePlayIcon className="h-5 w-5" />
            <span>{googlePlayLabel}</span>
          </button>

          <button
            type="button"
            onClick={onAppStoreClick}
            className="font-jakarta flex h-12 items-center justify-center gap-2.5 rounded-xl bg-[#F5B800] px-4 text-sm font-semibold text-[#111827] shadow-sm transition hover:bg-[#E0A800] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#036246] focus-visible:ring-offset-2"
          >
            <AppleIcon className="h-5 w-5" />
            <span>{appStoreLabel}</span>
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
