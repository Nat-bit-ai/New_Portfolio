import { SplitText } from "@/components/SplitText";

interface SectionHeadingProps {
  outlineText: string;
  solidText?: string;
  align?: "left" | "center";
  jelly?: boolean;
  className?: string;
}

export function SectionHeading({
  outlineText,
  solidText,
  align = "left",
  jelly = false,
  className = "",
}: SectionHeadingProps) {
  const alignment = align === "center" ? "text-center items-center" : "items-start";

  return (
    <h2
      className={`dsp mb-8 flex flex-col text-[clamp(44px,10vw,136px)] leading-[0.9] tracking-[-0.025em] sm:mb-14 ${alignment} ${className}`}
    >
      <SplitText text={outlineText} mode="io" outlined jelly={jelly} />
      {solidText ? (
        <SplitText text={solidText} mode="io" delayMs={200} jelly={jelly} />
      ) : null}
    </h2>
  );
}
