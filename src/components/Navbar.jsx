import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import defaultLogo from "../assets/logo2.svg";

const defaultLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "How it Works", href: "/how-it-works-customer" },
  { name: "Trust & Safety", href: "/trust-safety" },
  { name: "Blog", href: "/blog" },
  { name: "Support", href: "/support" },
];

function ArrowIcon({ className = "h-4 w-4" }) {
  return (
    <svg
      className={`shrink-0 ${className}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
    </svg>
  );
}

function LogoFallback() {
  return (
    <span className="flex items-center gap-2 text-[#036246]">
      <svg
        className="site-logo navbar-logo h-7 w-7 shrink-0"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
        <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
      </svg>
      <span className="text-lg font-bold tracking-tight">ecohomely</span>
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Navbar frame (same system as Hero / How it Works):                  */
/* white tiles with 10px rounded corners, 6px light-grey gutters,      */
/* No circles: those sit at the top corners of the Hero.              */
/* Nav tile: 1367px wide (same column as the Hero), 80px tall.         */
/* No top gutter: the navbar sits at the very top of the page. Its     */
/* 3px bottom gutter + the Hero's 3px top gutter make one 6px gutter.  */
/* ------------------------------------------------------------------ */

const GUTTER = 6; // px between tiles
const HALF = GUTTER / 2;

function NavFrame({ children }) {
  const tile = "rounded-b-[10px] bg-white";

  return (
    <div
      style={{ paddingBottom: HALF, columnGap: GUTTER }}
      className="relative grid w-full grid-cols-[minmax(12px,1fr)_minmax(0,1367px)_minmax(12px,1fr)] overflow-x-clip bg-[#FBFBFB]"
    >
      <div aria-hidden="true" className={tile} />

      <div className={`relative ${tile}`}>
        {/* No circles here: the Hero draws them at its top corners. */}
        <div className="relative z-[2]">{children}</div>
      </div>

      <div aria-hidden="true" className={tile} />
    </div>
  );
}

function Navbar({
  logoSrc = defaultLogo,
  homeHref = "/",
  links = defaultLinks,
  activeHref,
  downloadHref = "#download-app",
  downloadLabel = "Download App",
  onDownloadClick,
}) {
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  // Store the source that failed so a newly supplied logo gets a fresh try.
  const [failedLogoSrc, setFailedLogoSrc] = useState(null);
  const logoFailed = failedLogoSrc === logoSrc;
  const resolvedActiveHref = activeHref ?? pathname;

  // Close the mobile drawer with the Escape key.
  useEffect(() => {
    if (!menuOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  const isLinkActive = (link) =>
    link.active ?? (link.href === resolvedActiveHref);

  const handleDownloadClick = (event) => {
    if (onDownloadClick) {
      event.preventDefault();
      onDownloadClick(event);
    }
    setMenuOpen(false);
  };

  return (
    <header id="top" className="w-full">
      <NavFrame>
        <nav
          aria-label="Main navigation"
          className="flex h-20 w-full items-center justify-between gap-4 px-4 sm:px-6 lg:px-6"
        >
          {/* Left: brand logo */}
          <Link
            to={homeHref}
            aria-label="Ecohomely Home"
            className="flex shrink-0 items-center"
          >
            {logoFailed ? (
              <LogoFallback />
            ) : (
              <img
                src={logoSrc}
                alt="Ecohomely"
                className="site-logo navbar-logo"
                onError={() => setFailedLogoSrc(logoSrc)}
              />
            )}
          </Link>

          {/* Center: desktop navigation links */}
          <ul className="hidden items-center gap-5 lg:flex xl:gap-7">
            {links.map((link) => {
              const active = isLinkActive(link);
              const linkClassName = `relative inline-block whitespace-nowrap py-1.5 text-sm transition-colors ${
                active
                  ? "font-semibold text-[#111827]"
                  : "font-medium text-[#1F2937] hover:text-[#036246]"
              }`;

              return (
                <li key={link.name}>
                  {link.href.startsWith("/") ? (
                    <Link
                      to={link.href}
                      aria-current={active ? "page" : undefined}
                      className={linkClassName}
                    >
                      {link.name}

                      {active && (
                        <span
                          aria-hidden="true"
                          className="absolute -bottom-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#036246]"
                        />
                      )}
                    </Link>
                  ) : (
                    <a
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      className={linkClassName}
                    >
                      {link.name}

                      {active && (
                        <span
                          aria-hidden="true"
                          className="absolute -bottom-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#036246]"
                        />
                      )}
                    </a>
                  )}
                </li>
              );
            })}
          </ul>

          {/* Right: download CTA + mobile menu toggle */}
          <div className="flex shrink-0 items-center gap-3">
            <a
              href={downloadHref}
              onClick={handleDownloadClick}
              className="hidden min-h-[52px] w-[181px] shrink-0 cursor-pointer items-center justify-center gap-[10px] whitespace-nowrap rounded-[12px] bg-[#036246] px-4 py-[15px] text-sm font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#024e38] hover:shadow-lg active:translate-y-0 active:shadow-md sm:inline-flex"
            >
              <span>{downloadLabel}</span>
              <ArrowIcon className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="flex h-10 w-10 items-center justify-center rounded-md text-[#036246] transition-all duration-300 hover:bg-green-50 active:scale-95 lg:hidden"
            >
              {menuOpen ? (
                <svg
                  className="h-6 w-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M6 18 18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg
                  className="h-6 w-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </nav>

        {/* Mobile navigation drawer */}
        {menuOpen && (
          <div
            id="mobile-menu"
            className="menu-panel border-t border-[#E5E7EB] bg-white px-4 py-4 sm:px-8 lg:hidden lg:px-14"
          >
            <div className="flex flex-col gap-1">
              {links.map((link) => {
                const active = isLinkActive(link);
                const mobileLinkClassName = `flex items-center justify-between rounded-md px-3 py-2.5 text-sm transition-colors ${
                  active
                    ? "bg-green-50/70 font-semibold text-[#036246]"
                    : "font-medium text-[#1F2937] hover:bg-green-50 hover:text-[#036246]"
                }`;

                return link.href.startsWith("/") ? (
                  <Link
                    key={link.name}
                    to={link.href}
                    onClick={() => setMenuOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={mobileLinkClassName}
                  >
                    <span>{link.name}</span>
                    {active && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#036246]" />
                    )}
                  </Link>
                ) : (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={mobileLinkClassName}
                  >
                    <span>{link.name}</span>
                    {active && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#036246]" />
                    )}
                  </a>
                );
              })}

              <a
                href={downloadHref}
                onClick={handleDownloadClick}
                className="mt-3 inline-flex min-h-[58px] w-[181px] shrink-0 cursor-pointer items-center justify-center gap-[10px] whitespace-nowrap rounded-[12px] bg-[#036246] px-4 py-[15px] text-sm font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#024e38] hover:shadow-lg active:translate-y-0 active:shadow-md"
              >
                <span>{downloadLabel}</span>
                <ArrowIcon className="h-4 w-4" />
              </a>
            </div>
          </div>
        )}
      </NavFrame>
    </header>
  );
}

export default Navbar;