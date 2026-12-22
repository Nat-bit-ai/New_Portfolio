import { aboutContent } from "@/data/site";

export function MarqueeBand() {
  const repeatedItems = [
    ...aboutContent.marqueeItems,
    ...aboutContent.marqueeItems,
  ];

  return (
    <div
      aria-hidden="true"
      className="w-full overflow-hidden whitespace-nowrap py-4 sm:py-8"
    >
      <div data-x="-0.35" className="will-change-transform">
        <div className="marquee-track band-text dsp inline-block text-[clamp(44px,10vw,140px)] leading-none text-transparent">
          {repeatedItems.map((item, idx) => (
            <span key={`${item}-${idx}`} className="mx-4 inline-block sm:mx-6">
              {item} ✦
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
