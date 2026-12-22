"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import Image from "next/image";
import { aboutContent } from "@/data/site";

const MOSAIC_CELLS = Array.from({ length: 100 }, (_, i) => {
  const row = Math.floor(i / 10);
  const col = i % 10;
  return (row + col) * 45 + ((i * 19) % 140);
});

export function About() {
  const meRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = meRef.current;
    if (!node) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
      const id = window.requestAnimationFrame(() => setInView(true));
      return () => window.cancelAnimationFrame(id);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const node = meRef.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = node.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;

    node.style.setProperty("--rx", `${(-py * 16).toFixed(2)}deg`);
    node.style.setProperty("--ry", `${(px * 16).toFixed(2)}deg`);
    node.style.setProperty("--tx", `${(px * 14).toFixed(1)}px`);
    node.style.setProperty("--ty", `${(py * 14).toFixed(1)}px`);
  };

  const handleMouseLeave = () => {
    const node = meRef.current;
    if (!node) return;
    node.style.setProperty("--rx", "0deg");
    node.style.setProperty("--ry", "0deg");
    node.style.setProperty("--tx", "0px");
    node.style.setProperty("--ty", "0px");
  };

  return (
    <section
      id="about"
      className="lined-section mx-auto w-full max-w-[1090px] px-5 py-16 sm:px-8 md:py-24"
    >
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(240px,360px)_1fr] lg:gap-16">
        <figure className="mx-auto flex w-full max-w-[300px] flex-col items-center text-center sm:max-w-[340px]">
          <div
            ref={meRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className={`me w-full aspect-square ${inView ? "in" : ""}`}
          >
            <div className="frame relative h-full w-full overflow-hidden rounded-full border-2 border-[var(--a)]/40 bg-gradient-to-br from-[#0f1626] via-[#12223a] to-[#070b14] p-6 shadow-[0_0_50px_-14px_rgba(70,200,255,0.45)]">
              <div className="mos" aria-hidden="true">
                {MOSAIC_CELLS.map((delay, idx) => (
                  <i key={idx} style={{ "--d": delay } as CSSProperties} />
                ))}
              </div>
              <Image
                src="/images/apple-touch-icon.png"
                alt={`Portrait mark of ${aboutContent.captionName}`}
                width={320}
                height={320}
                className="h-full w-full rounded-full object-contain"
              />
            </div>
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
