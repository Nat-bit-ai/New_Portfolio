import { aboutContent } from "@/data/site";

export function MarqueeBand() {
  const repeatedItems = [...aboutContent.marqueeItems, ...aboutContent.marqueeItems];

  return (
    <div
      aria-hidden="true"
      className="w-full overflow-hidden whitespace-nowrap py-4 sm:py-8"
    >
      <div className="marquee-track dsp inline-block text-[clamp(44px,10vw,140px)] leading-none text-transparent [-webkit-text-stroke:1.5px_rgba(234,240,250,0.35)]">
        {repeatedItems.map((item, idx) => (
          <span key={`${item}-${idx}`} className="mx-4 inline-block sm:mx-6">
            {item} <span className="text-[var(--a)] [-webkit-text-stroke:0]">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
