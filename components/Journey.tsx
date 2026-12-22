import { journeyItems } from "@/data/journey";
import { SectionHeading } from "@/components/SectionHeading";

export function Journey() {
  return (
    <section
      id="journey"
      className="mx-auto w-full max-w-[1090px] border-t border-[var(--line)] px-5 py-16 sm:px-8 md:py-24"
    >
      <SectionHeading outlineText="Journey" />

      <div className="relative mx-auto max-w-[1040px]">
        {/* Vertical timeline rail */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-[9px] top-0 w-0.5 rounded-full bg-gradient-to-b from-[var(--a)] via-[#8a7bff] to-[var(--line)] md:left-1/2 md:-translate-x-1/2"
        />

        <ol className="space-y-10 md:space-y-16">
          {journeyItems.map((item, index) => {
            const isEven = index % 2 === 1;

            return (
              <li
                key={item.id}
                className="relative grid grid-cols-1 items-center gap-3 pl-10 md:grid-cols-2 md:gap-16 md:pl-0"
              >
                {/* Timeline node */}
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-5 h-5 w-5 rounded-full border-2 border-[var(--a)] bg-[var(--bg)] shadow-[0_0_0_5px_rgba(70,200,255,0.12),0_0_20px_rgba(70,200,255,0.45)] md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2"
                />

                <span
                  aria-hidden="true"
                  className={`dsp text-[44px] leading-none text-transparent [-webkit-text-stroke:1.5px_rgba(234,240,250,0.3)] transition-colors hover:text-[var(--a)] hover:[-webkit-text-stroke-color:var(--a)] md:text-[clamp(64px,9vw,132px)] ${
                    isEven ? "md:order-2 md:text-left" : "md:text-right"
                  }`}
                >
                  {item.year}
                </span>

                <div
                  className={`rounded-3xl border border-[var(--line)] bg-[var(--card)]/80 p-6 backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-[var(--a)] hover:shadow-[0_14px_34px_-16px_rgba(70,200,255,0.35)] ${
                    isEven ? "md:order-1" : ""
                  }`}
                >
                  <time className="mb-3 inline-block rounded-full bg-[var(--a)]/15 px-3.5 py-1 text-[13px] font-semibold text-[var(--a)]">
                    {item.period}
                  </time>
                  <h3 className="mb-2 font-display text-[clamp(20px,2.4vw,30px)] font-bold leading-tight tracking-[-0.02em] text-[var(--ink)]">
                    {item.title}
                  </h3>
                  <p className="leading-relaxed text-[var(--mut)]">
                    {item.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
