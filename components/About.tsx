import Image from "next/image";
import { aboutContent } from "@/data/site";

export function About() {
  return (
    <section
      id="about"
      className="mx-auto w-full max-w-[1090px] border-t border-[var(--line)] px-5 py-16 sm:px-8 md:py-24"
    >
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(240px,360px)_1fr] lg:gap-16">
        <figure className="mx-auto flex w-full max-w-[300px] flex-col items-center text-center sm:max-w-[340px]">
          <div className="relative aspect-square w-full overflow-hidden rounded-full border-2 border-[var(--a)]/40 bg-gradient-to-br from-[#0f1626] via-[#12223a] to-[#070b14] p-6 shadow-[0_0_50px_-14px_rgba(70,200,255,0.45)]">
            <Image
              src="/images/apple-touch-icon.png"
              alt={`Portrait mark of ${aboutContent.captionName}`}
              width={320}
              height={320}
              className="h-full w-full rounded-full object-contain"
            />
          </div>
          <figcaption className="mt-4 text-base text-[var(--mut)] sm:text-lg">
            <strong className="block font-display text-2xl font-bold tracking-tight text-[var(--ink)] sm:text-3xl">
              {aboutContent.captionName}
            </strong>
            {aboutContent.captionDepartment}
          </figcaption>
        </figure>

        <div>
          <h2 className="font-display text-[clamp(32px,4.8vw,64px)] font-extrabold leading-[1.04] tracking-[-0.03em] text-[var(--ink)]">
            {aboutContent.heading}
          </h2>
          <div className="mt-6 space-y-5 text-[clamp(17px,1.6vw,21px)] leading-relaxed text-[var(--mut)]">
            {aboutContent.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
