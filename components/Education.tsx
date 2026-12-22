import { educationItems } from "@/data/education";
import { SectionHeading } from "@/components/SectionHeading";

export function Education() {
  return (
    <section
      id="education"
      className="mx-auto w-full max-w-[1090px] border-t border-[var(--line)] px-5 py-16 sm:px-8 md:py-24"
    >
      <SectionHeading outlineText="Education" solidText="& certificates" />

      <div className="border-t border-[var(--line)]">
        {educationItems.map((item) => (
          <article
            key={item.id}
            className="grid grid-cols-1 items-start gap-2 border-b border-[var(--line)] py-6 transition-[padding,border-color] duration-300 hover:border-[var(--a)] sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-x-10 sm:py-8 sm:hover:pl-3"
          >
            <div>
              <h3 className="flex flex-wrap items-center gap-x-3.5 gap-y-2 font-display text-[clamp(21px,2.6vw,32px)] font-bold leading-tight tracking-[-0.02em] text-[var(--ink)]">
                <span>{item.title}</span>
                <span className="rounded-full border border-[var(--line)] bg-[var(--a)]/10 px-3 py-1 font-sans text-xs font-semibold uppercase tracking-widest text-[var(--a)]">
                  {item.badge}
                </span>
              </h3>
              <p className="mt-2 font-medium text-[var(--ink)]">
                {item.institution}
              </p>
              <p className="mt-1 max-w-[62ch] leading-relaxed text-[var(--mut)]">
                {item.description}
              </p>
            </div>

            <time className="text-sm whitespace-nowrap text-[var(--mut)] sm:pt-2">
              {item.period}
            </time>
          </article>
        ))}
      </div>
    </section>
  );
}
