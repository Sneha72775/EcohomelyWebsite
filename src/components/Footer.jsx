import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUp } from "lucide-react";
import ecohomelyIcon from "../assets/Eco.png";
import logo1 from "../assets/logo1.svg";
import ecohomelyWordmark from "../assets/Heading.svg";

/* ------------------------------------------------------------------ */
/* Ecohomely "e" mark with a crisp inline SVG fallback                 */
/* ------------------------------------------------------------------ */

function EcoMark({ src = ecohomelyIcon, className = "", style }) {
  const [failed, setFailed] = useState(false);
  const markClassName = `shrink-0 rotate-0 object-contain opacity-100 ${className}`;

  if (failed) {
    return (
      <svg
        viewBox="0 0 100 100"
        style={style}
        className={markClassName}
        role="presentation"
        aria-hidden="true"
      >
        <text
          x="50"
          y="54"
          textAnchor="middle"
          dominantBaseline="middle"
          fill="currentColor"
          fontFamily="'Inter', sans-serif"
          fontSize="92"
          fontWeight="700"
        >
          e
        </text>
      </svg>
    );
  }

  return (
    <img
      src={src}
      alt=""
      aria-hidden="true"
      style={style}
      onError={() => setFailed(true)}
      className={`${markClassName} brightness-0 invert`}
    />
  );
}

/* ------------------------------------------------------------------ */
/* Ecohomely wordmark from assets with clean heading fallback          */
/* ------------------------------------------------------------------ */

function EcoWordmark({ className = "" }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <h2
        style={{ fontFamily: "'Inter', sans-serif" }}
        className={`m-0 flex items-center justify-center whitespace-nowrap text-[48px] font-bold leading-none tracking-[-0.02em] text-white sm:text-[84px] md:text-[116px] lg:text-[168px] xl:text-[200px] ${className}`}
      >
        Ecohomely
      </h2>
    );
  }

  return (
    <h2 className={`m-0 flex items-center justify-center ${className}`}>
      <img
        src={ecohomelyWordmark}
        alt="Ecohomely"
        onError={() => setFailed(true)}
        className="h-[46px] w-auto max-w-full object-contain brightness-0 invert sm:h-[78px] md:h-[108px] lg:h-[158px] xl:h-[186px]"
      />
    </h2>
  );
}

/* ------------------------------------------------------------------ */
/* Inline social icons                                                 */
/* ------------------------------------------------------------------ */

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true">
      <path d="M13.5 21v-7h2.4l.36-2.8H13.5V9.41c0-.81.23-1.36 1.39-1.36h1.48V5.55A19.7 19.7 0 0 0 14.21 5.4c-2.14 0-3.6 1.3-3.6 3.7v2.1H8.2V14h2.41v7h2.89Z" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true">
      <path d="M17.53 3H21l-7.19 8.21L22.5 21h-6.56l-4.6-5.87L6 21H2.53l7.7-8.8L2 3h6.72l4.16 5.3L17.53 3Zm-1.15 16h1.9L7.68 4.9H5.66L16.38 19Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-3.5 w-3.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17" cy="7" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true">
      <path d="M6.94 5a1.94 1.94 0 1 1-3.88 0 1.94 1.94 0 0 1 3.88 0ZM3.25 8.5h3.4V21h-3.4V8.5Zm5.56 0h3.26v1.71h.05c.45-.86 1.56-1.77 3.2-1.77 3.42 0 4.05 2.25 4.05 5.18V21h-3.4v-6.36c0-1.52-.03-3.47-2.11-3.47-2.12 0-2.44 1.65-2.44 3.36V21H8.81V8.5Z" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Footer data                                                         */
/* ------------------------------------------------------------------ */

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/how-it-works-customer" },
  { label: "Customers", href: "/blog" },
  { label: "Professionals", href: "/blog" },
  { label: "Contact", href: "/#contact" },
];

const serviceLinks = [
  { label: "Electrician", href: "/services" },
  { label: "Tutors", href: "/services" },
  { label: "Smart home", href: "/services" },
  { label: "Cleaning", href: "/services" },
  { label: "Appliance Repaire", href: "/services" },
  { label: "View All", href: "/services" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "/legalpage" },
  { label: "Terms Of Services", href: "/trust-safety" },
  { label: "Disclaimer", href: "/disclaimer" },
];

const socialLinks = [
  { label: "Facebook", href: "https://www.facebook.com", Icon: FacebookIcon },
  { label: "X", href: "https://www.x.com", Icon: XIcon },
  { label: "Instagram", href: "https://www.instagram.com", Icon: InstagramIcon },
  { label: "LinkedIn", href: "https://www.linkedin.com", Icon: LinkedInIcon },
];

const linkClass =
  "inline-block text-[12.5px] text-white/80 transition-all duration-300 hover:translate-x-0.5 hover:text-white";

/* ------------------------------------------------------------------ */
/* Footer                                                              */
/* ------------------------------------------------------------------ */

export default function Footer({ showTopBadge, className = "" }) {
  const { pathname } = useLocation();
  const shouldShowTopBadge = showTopBadge ?? pathname === "/";
  const lockupRef = useRef(null);

  // The "e" mark is sized to the wordmark's capital E. If the viewport is too
  // narrow for the full lockup, scale the pair together so they keep matching.
  useEffect(() => {
    const lockup = lockupRef.current;
    if (!lockup) return undefined;

    const update = () => {
      const parent = lockup.parentElement;
      if (!parent) return;
      const available = parent.clientWidth;
      // offsetWidth ignores transforms, so this stays the natural size.
      const natural = lockup.offsetWidth;
      const scale = natural > available ? available / natural : 1;
      lockup.style.transform = scale < 0.999 ? `scale(${scale})` : "";
    };

    update();

    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", update);
      return () => window.removeEventListener("resize", update);
    }

    const observer = new ResizeObserver(update);
    if (lockup.parentElement) observer.observe(lockup.parentElement);
    observer.observe(lockup);
    return () => observer.disconnect();
  }, []);

  return (
    <footer className={`relative w-full overflow-x-clip bg-[#036246] pb-5 pt-8 text-white lg:h-[636px] lg:pb-8 lg:pt-10 ${className}`}>
      {/* Overlapping scroll-to-top badge */}
      {shouldShowTopBadge && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Scroll to top"
          className="group absolute -top-6 right-8 z-20 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border-[3px] border-white bg-[#036246] text-white shadow-lg transition hover:scale-105 sm:right-14 lg:right-20"
        >
          <EcoMark style={{ width: "24px", height: "24px" }} className="transition group-hover:hidden" />
          <ArrowUp
            className="absolute hidden h-5 w-5 group-hover:block"
            aria-hidden="true"
          />
        </button>
      )}

      <div className="relative mx-auto flex h-full w-full max-w-[1440px] flex-col justify-between px-6 sm:px-12 lg:px-20 xl:px-28">
        {/* Top navigation + social grid */}
        <div className="mx-auto grid w-full max-w-[1160px] grid-cols-2 gap-5 sm:grid-cols-4 lg:gap-8">
          <div>
            <p className="mb-2 text-[13px] font-bold text-white">Quick Links</p>
            <ul className="flex flex-col gap-1">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-2 text-[13px] font-bold text-white">Services</p>
            <ul className="flex flex-col gap-1">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-2 text-[13px] font-bold text-white">Legal</p>
            <ul className="flex flex-col gap-1">
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-2 text-[13px] font-bold text-white">Follow Us</p>
            <div className="flex items-center gap-2.5">
              {socialLinks.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#036246] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:scale-110 hover:bg-[#F5C518] hover:text-[#111827]"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Center brand lockup: "e" mark sitting beside the ecohomely wordmark */}
        <div className="relative mx-auto my-6 flex w-full max-w-[1240px] select-none items-center justify-center sm:my-8 lg:my-0">
          {/* Bottom-aligned ambient blur */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 -bottom-4 z-0 h-12 rounded-full bg-white/45 blur-[36px] sm:-bottom-5 sm:h-16 sm:blur-[48px]"
          />

          <div
            ref={lockupRef}
            className="relative inline-flex shrink-0 origin-center items-start justify-center gap-2 sm:gap-3 lg:gap-4 xl:gap-5"
          >
            <EcoMark
              src={logo1}
              className="relative z-10 h-[36px] w-auto shrink-0 text-white sm:h-[61px] md:h-[84px] lg:h-[123px] xl:h-[145px]"
            />

            <EcoWordmark className="relative z-10 [filter:drop-shadow(0_14px_10px_rgba(0,0,0,0.55))_drop-shadow(0_20px_16px_rgba(255,255,255,0.28))]" />
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mx-auto flex w-full max-w-[1160px] flex-col items-center justify-between gap-2 border-t border-white/15 pt-3 text-[11px] text-white/85 sm:flex-row">
          <p>Copyrights© 2026 Ecohomely. All rights reserved.</p>
          <a
            href="#your-needs"
            className="text-white underline underline-offset-4 transition hover:opacity-80"
          >
            Review Our Apps
          </a>
        </div>
      </div>
    </footer>
  );
}