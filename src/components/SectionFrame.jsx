export default function SectionFrame({
  children,
  className = "",
  innerClassName = "bg-white",
  borderClassName = "border-[#E5E7EB]",
  showInnerBorder = true,
  innerBorderClassName = "border-[#E5E7EB]/70",
}) {
  return (
    <div
      className={`w-full border-b border-[#E5E7EB] bg-[#FAFAFA] ${className}`}
    >
      <div
        className={`relative mx-auto w-full max-w-[1440px] border-x ${borderClassName} ${innerClassName}`}
      >
        {showInnerBorder && (
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 z-20 rounded-[20px] border sm:rounded-[28px] ${innerBorderClassName}`}
          />
        )}
        <div className="relative z-10">{children}</div>
      </div>
    </div>
  );
}
