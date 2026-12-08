import { useEffect, useRef } from "react";

export default function SectionFrame({
  children,
  className = "",
  innerClassName = "bg-white",
  borderClassName = "border-[#E5E7EB]",
  showInnerBorder = true,
  innerBorderClassName = "border-[#E5E7EB]/70",
  reveal = true,
}) {
  const contentRef = useRef(null);

  useEffect(() => {
    const element = contentRef.current;
    if (!element) return undefined;

    element.classList.remove("reveal", "is-visible");

    if (!reveal) return undefined;

    const reduceMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduceMotion) return undefined;

    // Sections already in view on first paint stay visible immediately.
    if (element.getBoundingClientRect().top < window.innerHeight * 0.94) {
      return undefined;
    }

    element.classList.add("reveal");

    if (typeof IntersectionObserver === "undefined") {
      element.classList.add("is-visible");
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          element.classList.add("is-visible");
          observer.disconnect();
        }
      },
      { threshold: 0.06, rootMargin: "0px 0px -48px 0px" },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [reveal]);

  return (
    <div className={`w-full border-b border-[#E5E7EB] bg-[#FAFAFA] ${className}`}>
      <div
        className={`relative mx-auto w-full max-w-[1440px] border-x ${borderClassName} ${innerClassName}`}
      >
        {showInnerBorder && (
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 z-20 rounded-[20px] border sm:rounded-[28px] ${innerBorderClassName}`}
          />
        )}
        <div ref={contentRef} className="relative z-10">
          {children}
        </div>
      </div>
    </div>
  );
}
