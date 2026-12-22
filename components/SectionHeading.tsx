interface SectionHeadingProps {
  outlineText: string;
  solidText?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  outlineText,
  solidText,
  align = "left",
  className = "",
}: SectionHeadingProps) {
  const alignment = align === "center" ? "text-center items-center" : "items-start";

  return (
    <h2
      className={`dsp mb-8 flex flex-col text-[clamp(44px,10vw,136px)] leading-[0.9] tracking-[-0.025em] sm:mb-14 ${alignment} ${className}`}
    >
      <span className="outline-text block w-fit text-transparent transition-colors hover:text-[var(--a)]">
        {outlineText}
      </span>
      {solidText ? <span className="block w-fit">{solidText}</span> : null}
    </h2>
  );
}
