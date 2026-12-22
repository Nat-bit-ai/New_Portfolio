"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";

interface SplitTextProps {
  text: string;
  mode?: "hero" | "io";
  delayMs?: number;
  outlined?: boolean;
  jelly?: boolean;
  className?: string;
}

export function SplitText({
  text,
  mode = "io",
  delayMs = 0,
  outlined = false,
  jelly = false,
  className = "",
}: SplitTextProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [inView, setInView] = useState(mode === "hero");

  useEffect(() => {
    if (mode === "hero") return;
    const node = ref.current;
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
      { threshold: 0.15 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [mode]);

  const words = text.split(" ");
  let charIndex = 0;

  return (
    <span
      ref={ref}
      style={{ "--b": `${delayMs}ms` } as CSSProperties}
      className={`sp block w-fit ${outlined ? "ol" : ""} ${
        mode === "io" ? "io-heading" : ""
      } ${jelly ? "jelly-heading" : ""} ${inView ? "in" : ""} ${className}`}
    >
      {words.map((word, wIdx) => (
        <span key={`${word}-${wIdx}`} className="w">
          {Array.from(word).map((char) => {
            const idx = charIndex++;
            const sx = (((idx * 37) % 44) - 22).toFixed(0);
            const sy = (((idx * 53) % 40) - 20).toFixed(0);
            const sr = (((idx * 29) % 28) - 14).toFixed(0);
            return (
              <span key={idx} className="c">
                <i
                  style={
                    {
                      "--i": idx,
                      "--sx": `${sx}px`,
                      "--sy": `${sy}px`,
                      "--sr": `${sr}deg`,
                    } as CSSProperties
                  }
                >
                  {char}
                </i>
              </span>
            );
          })}
          {wIdx < words.length - 1 ? "\u00A0" : ""}
        </span>
      ))}
    </span>
  );
}
