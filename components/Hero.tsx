import { heroContent, siteConfig } from "@/data/site";
import { HeroCanvas } from "@/components/HeroCanvas";
import { SplitText } from "@/components/SplitText";

export function Hero() {
  return (
    <section
      id="top"
      className="relative mx-auto flex min-h-[calc(100svh-76px)] w-full max-w-[1090px] flex-col justify-center overflow-hidden px-5 py-12 sm:px-8 md:py-20"
    >
      <HeroCanvas />
      <div className="relative z-10 flex flex-col items-start">
        <p className="hero-badge mb-5 flex items-center gap-2.5 text-sm text-[var(--mut)] sm:mb-6 sm:text-[15px]">
          <span
            aria-hidden="true"
            className="h-2 w-2 shrink-0 rounded-full bg-[var(--a)] shadow-[0_0_12px_var(--a)]"
          />
          <span>{heroContent.badge}</span>
        </p>

        <h1 className="dsp text-[clamp(52px,15.5vw,176px)] leading-[0.88] tracking-[-0.03em]">
          <SplitText text={heroContent.firstName} mode="hero" />
          <SplitText
            text={heroContent.lastName}
            mode="hero"
            delayMs={350}
            outlined
          />
        </h1>

        <p className="hero-lead mt-7 max-w-[460px] text-[clamp(17px,1.8vw,20px)] leading-relaxed text-[var(--mut)] sm:mt-9">
          {heroContent.lead}
        </p>

        <div className="hero-cta mt-7 flex flex-wrap gap-3.5 sm:mt-8">
          <a
            href={heroContent.primaryCta.href}
            data-mag
            className="mag-btn inline-flex min-h-[46px] items-center gap-2.5 rounded-full bg-[var(--a)] px-6 font-semibold text-[#04101a] transition hover:bg-white hover:shadow-[0_10px_40px_-8px_rgba(70,200,255,0.7)]"
          >
            {heroContent.primaryCta.label}
          </a>
          <a
            href={heroContent.cvCta.href}
            download={siteConfig.cvFileName}
            data-mag
            className="mag-btn ghost-btn inline-flex min-h-[46px] items-center rounded-full border-[1.5px] border-[var(--line)] px-6 font-medium text-[var(--ink)] transition hover:border-[var(--a)] hover:bg-[var(--a)]/10"
          >
            {heroContent.cvCta.label}
          </a>
        </div>
      </div>
    </section>
  );
}
