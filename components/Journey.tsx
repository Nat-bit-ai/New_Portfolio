"use client";

import { useEffect, useRef, useState } from "react";
import { journeyItems } from "@/data/journey";
import { SectionHeading } from "@/components/SectionHeading";

export function Journey() {
  const railRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Array<HTMLLIElement | null>>([]);
  const [activeItems, setActiveItems] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
      const id = window.requestAnimationFrame(() => {
        const allActive: Record<string, boolean> = {};
        journeyItems.forEach((item) => {
          allActive[item.id] = true;
        });
        setActiveItems(allActive);
        if (fillRef.current) fillRef.current.style.height = "100%";
      });
      return () => window.cancelAnimationFrame(id);
    }

    const countTo = (el: HTMLElement, targetYear: number) => {
      const startYear = Math.max(2015, targetYear - 8);
      const t0 = performance.now();
      const duration = 550;
      const step = (now: number) => {
        const p = Math.min(1, Math.max(0, (now - t0) / duration));
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = String(Math.round(startYear + (targetYear - startYear) * eased));
        if (p < 1) {
          window.requestAnimationFrame(step);
        }
      };
      window.requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("data-id");
            if (id) {
              setActiveItems((prev) => ({ ...prev, [id]: true }));
              const yearEl = entry.target.querySelector<HTMLElement>(".zn[data-y]");
              const targetY = Number(yearEl?.dataset.y || 0);
              if (yearEl && targetY) {
                countTo(yearEl, targetY);
              }
            }
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 }
    );

    itemRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    const updateFill = () => {
      const rail = railRef.current;
      const fill = fillRef.current;
      if (!rail || !fill) return;
      const rect = rail.getBoundingClientRect();
      const vh = window.innerHeight;
      const progress = Math.min(
        1,
        Math.max(0, (vh * 0.65 - rect.top) / Math.max(1, rect.height))
      );
      fill.style.height = `${(progress * 100).toFixed(1)}%`;
    };

    updateFill();
    window.addEventListener("scroll", updateFill, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateFill);
    };
  }, []);

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    card.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <section
      id="journey"
      className="lined-section mx-auto w-full max-w-[1090px] px-5 py-16 sm:px-8 md:py-24"
    >
      <SectionHeading outlineText="Journey" />

      <div ref={railRef} className="relative mx-auto max-w-[1040px]">
        {/* Background track */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-[9px] top-0 w-0.5 rounded-full bg-[var(--line)] md:left-1/2 md:-translate-x-1/2"
        />
        {/* Scroll-driven glowing fill */}
        <div
          ref={fillRef}
          aria-hidden="true"
          className="absolute left-[9px] top-0 h-0 w-0.5 rounded-full bg-gradient-to-b from-[var(--a)] to-[#8a7bff] shadow-[0_0_16px_var(--a)] md:left-1/2 md:-translate-x-1/2"
        />

        <ol className="space-y-10 md:space-y-16">
          {journeyItems.map((item, index) => {
            const isEven = index % 2 === 1;
            const isOn = Boolean(activeItems[item.id]);

            return (
              <li
                key={item.id}
                data-id={item.id}
                ref={(el) => {
                  itemRefs.current[index] = el;
                }}
                className={`zi relative grid grid-cols-1 items-center gap-3 pl-10 md:grid-cols-2 md:gap-16 md:pl-0 ${
                  isOn ? "on" : ""
                }`}
              >
                <span
                  aria-hidden="true"
                  className="zi-dot absolute left-0 top-5 h-5 w-5 rounded-full border-2 border-[var(--line)] bg-[var(--bg)] md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2"
                  style={
                    isOn
                      ? {
                          borderColor: "var(--a)",
                          backgroundColor: "var(--a)",
                          boxShadow:
                            "0 0 0 6px rgba(70,200,255,0.15), 0 0 26px var(--a)",
                        }
                      : undefined
                  }
                />

                <span
                  aria-hidden="true"
                  data-y={item.year}
                  className={`zn dsp cursor-default text-[44px] leading-none text-transparent [-webkit-text-stroke:1.5px_rgba(234,240,250,0.3)] hover:text-[var(--a)] hover:[-webkit-text-stroke-color:var(--a)] md:text-[clamp(64px,9vw,132px)] ${
                    isEven ? "md:order-2 md:text-left" : "md:text-right"
                  }`}
                >
                  {item.year}
                </span>

                <div
                  onMouseMove={handleCardMouseMove}
                  className={`zc rounded-3xl border border-[var(--line)] bg-[var(--card)]/80 p-6 backdrop-blur-md hover:-translate-y-1 hover:border-[var(--a)] ${
                    isEven ? "md:order-1" : ""
                  }`}
                >
                  <time className="relative mb-3 inline-block rounded-full bg-[var(--a)]/15 px-3.5 py-1 text-[13px] font-semibold text-[var(--a)]">
                    {item.period}
                  </time>
                  <h3 className="relative mb-2 font-display text-[clamp(20px,2.4vw,30px)] font-bold leading-tight tracking-[-0.02em] text-[var(--ink)]">
                    {item.title}
                  </h3>
                  <p className="relative leading-relaxed text-[var(--mut)]">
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
