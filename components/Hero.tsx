import { heroContent } from "@/data/site";

export function Hero() {
  return (
    <section
      id="top"
      className="mx-auto flex min-h-[calc(100svh-76px)] w-full max-w-[1090px] flex-col justify-center px-5 py-12 sm:px-8 md:py-20"
    >
      <div className="flex flex-col items-start">
        <p className="mb-5 flex items-center gap-2.5 text-sm text-[var(--mut)] sm:mb-6 sm:text-[15px]">
          <span
            aria-hidden="true"
            className="h-2 w-2 shrink-0 rounded-full bg-[var(--a)] shadow-[0_0_12px_var(--a)]"
          />
          <span>{heroContent.badge}</span>
        </p>

        <h1 className="dsp text-[clamp(52px,15.5vw,176px)] leading-[0.88] tracking-[-0.03em]">
          <span className="block">{heroContent.firstName}</span>
          <span className="outline-text block text-transparent transition-colors hover:text-[var(--a)]">
            {heroContent.lastName}
          </span>
        </h1>

        <p className="mt-7 max-w-[460px] text-[clamp(17px,1.8vw,20px)] leading-relaxed text-[var(--mut)] sm:mt-9">
          {heroContent.lead}
        </p>
      </div>
    </section>
  );
}
