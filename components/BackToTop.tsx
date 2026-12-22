"use client";

import { useEffect, useState } from "react";

const RADIUS = 23;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export function BackToTop() {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;

      setVisible(scrollTop > 320);
      setProgress(ratio);
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateScroll);
  }, []);

  const handleClick = () => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  const dashOffset = CIRCUMFERENCE * (1 - progress);

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Back to top"
      className={`fixed bottom-5 right-5 z-50 grid h-[52px] w-[52px] cursor-pointer place-items-center rounded-full bg-[#0f1626]/90 text-base font-bold text-[var(--ink)] backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:text-[var(--a)] ${
        visible
          ? "pointer-events-auto scale-100 opacity-100"
          : "pointer-events-none scale-75 opacity-0"
      }`}
    >
      <svg
        viewBox="0 0 52 52"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -rotate-90"
      >
        <circle
          cx="26"
          cy="26"
          r={RADIUS}
          fill="none"
          stroke="var(--line)"
          strokeWidth="2.5"
        />
        <circle
          cx="26"
          cy="26"
          r={RADIUS}
          fill="none"
          stroke="var(--a)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={dashOffset}
          className="transition-[stroke-dashoffset] duration-75"
        />
      </svg>
      <span aria-hidden="true">↑</span>
    </button>
  );
}
