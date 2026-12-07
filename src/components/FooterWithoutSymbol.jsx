import { Link } from "react-router-dom";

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
  { label: "Services", href: "/services" },
  { label: "Customers", href: "/#reviews" },
  { label: "Professionals", href: "/#for-professionals" },
  { label: "Contact", href: "/#contact" },
];

const serviceLinks = [
  { label: "Electrician", href: "/services" },
  { label: "Tutors", href: "/services" },
  { label: "Smart Home", href: "/services" },
  { label: "Cleaning", href: "/services" },
  { label: "Appliance Repair", href: "/services" },
  { label: "View All", href: "/services" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "#" },
  { label: "Terms Of Service", href: "#" },
  { label: "Disclaimer", href: "#" },
];

const socialLinks = [
  { label: "Facebook", href: "https://www.facebook.com", Icon: FacebookIcon },
  { label: "X", href: "https://www.x.com", Icon: XIcon },
  { label: "Instagram", href: "https://www.instagram.com", Icon: InstagramIcon },
  { label: "LinkedIn", href: "https://www.linkedin.com", Icon: LinkedInIcon },
];

const linkClass = "text-[12.5px] text-white/80 transition hover:text-white";

/* ------------------------------------------------------------------ */
/* Footer Without "e" Symbol                                           */
/* ------------------------------------------------------------------ */

export default function FooterWithoutSymbol() {
  return (
    <footer className="relative w-full bg-[#036246] pb-6 pt-10 text-white lg:pb-8 lg:pt-12">
      <div className="relative mx-auto flex w-full max-w-[1440px] flex-col justify-between px-6 sm:px-12 lg:px-28">
        {/* Top navigation + social grid */}
        <div className="mx-auto grid w-full max-w-[1128px] grid-cols-2 gap-6 sm:grid-cols-4 lg:gap-10">
          <div>
            <p className="mb-3 text-[14px] font-bold text-white">Quick Link</p>
            <ul className="flex flex-col gap-1.5">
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
            <p className="mb-3 text-[14px] font-bold text-white">Services</p>
            <ul className="flex flex-col gap-1.5">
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
            <p className="mb-3 text-[14px] font-bold text-white">Legal</p>
            <ul className="flex flex-col gap-1.5">
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className={linkClass}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-3 text-[14px] font-bold text-white">Links</p>
            <div className="flex items-center gap-2.5">
              {socialLinks.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#036246] shadow-sm transition hover:bg-[#F5C518] hover:text-[#111827]"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Compact center brand wordmark (without "e" symbol) */}
        <div className="mx-auto my-6 flex w-full max-w-[1128px] select-none items-center justify-center lg:my-8">
          <span
            style={{ fontFamily: "'Inter', sans-serif" }}
            className="flex items-center justify-center whitespace-nowrap text-[44px] font-bold capitalize leading-none tracking-[0em] text-white drop-shadow-[0_0_24px_rgba(255,255,255,0.2)] sm:text-[72px] md:text-[96px] lg:h-[118px] lg:shrink-0 lg:text-[118px]"
          >
            ecohomely
          </span>
        </div>

        {/* Bottom bar */}
        <div className="mx-auto flex w-full max-w-[1128px] flex-col items-center justify-between gap-3 border-t border-white/10 pt-4 text-[11.5px] text-white/75 sm:flex-row">
          <p>Copyright© 2026 Ecohomely. All rights reserved.</p>
          <a
            href="#your-needs"
            className="text-white/85 underline underline-offset-4 transition hover:text-white"
          >
            Review Our Apps
          </a>
        </div>
      </div>
    </footer>
  );
}
