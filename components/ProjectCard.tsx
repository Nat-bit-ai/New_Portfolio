"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import type { Project } from "@/types";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const { c1, c2, c3, accent } = project.gradient;
  const isEven = index % 2 === 1;
  const cardRef = useRef<HTMLElement>(null);
  const visRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = cardRef.current;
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
      { threshold: 0.18 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const handleVisMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const vis = visRef.current;
    if (!vis) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = vis.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    vis.style.setProperty("--rx", `${((0.5 - py) * 14).toFixed(2)}deg`);
    vis.style.setProperty("--ry", `${((px - 0.5) * 14).toFixed(2)}deg`);
    vis.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
    vis.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
  };

  const handleVisMouseLeave = () => {
    const vis = visRef.current;
    if (!vis) return;
    vis.style.setProperty("--rx", "0deg");
    vis.style.setProperty("--ry", "0deg");
  };

  return (
    <article
      ref={cardRef}
      style={{ "--c2": c2 } as CSSProperties}
      className={`proj grid grid-cols-1 items-center gap-7 md:grid-cols-[1.1fr_1fr] md:gap-12 lg:gap-16 ${
        inView ? "in" : ""
      }`}
    >
      <div
        ref={visRef}
        onMouseMove={handleVisMouseMove}
        onMouseLeave={handleVisMouseLeave}
        className={`vis group relative flex h-[280px] items-center justify-center overflow-hidden rounded-[28px] hover:rounded-[72px_28px_72px_28px] sm:h-[340px] md:h-[400px] ${
          isEven ? "md:order-2" : ""
        }`}
        style={{
          background: `linear-gradient(135deg, ${c1}, ${c2} 60%, ${c3})`,
        }}
      >
        <i
          aria-hidden="true"
          className="blob pointer-events-none absolute -left-[12%] -top-[18%] aspect-square w-[58%] bg-white/20"
        />
        <i
          aria-hidden="true"
          className="blob b2 pointer-events-none absolute -bottom-[16%] -right-[10%] aspect-square w-[42%] bg-black/15"
        />

        <div
          aria-hidden="true"
          className="phone relative z-10 h-[230px] w-[124px] rounded-[26px] border border-white/40 bg-white/15 p-2 shadow-[0_24px_50px_-18px_rgba(0,0,0,0.35)] backdrop-blur-md sm:h-[280px] sm:w-[144px] sm:rounded-[30px]"
        >
          <div className="flex h-full flex-col gap-3 overflow-hidden rounded-[20px] bg-gradient-to-b from-white/30 to-white/10 p-3 pt-5">
            <span className="phone-bar block h-2.5 w-2/3 rounded-full bg-white/45" />
            <span className="phone-bar block h-14 w-full rounded-xl bg-white/30" />
            <span className="phone-bar block h-10 w-full rounded-xl bg-white/25" />
          </div>
        </div>
      </div>

      <div>
        <div className="mb-2 flex items-center gap-2.5 text-sm text-[var(--mut)]">
          <span
            aria-hidden="true"
            className="meta-bar inline-block h-[3px] rounded-full"
            style={{ background: `linear-gradient(90deg, ${c1}, ${c3})` }}
          />
          <span>{project.meta}</span>
        </div>

        <h3 className="mb-3 font-display text-[clamp(28px,4vw,52px)] font-bold leading-none text-[var(--ink)]">
          {project.title}
        </h3>

        <p className="mb-5 max-w-[480px] leading-relaxed text-[var(--mut)]">
          {project.description}
        </p>

        <div className="mb-5 flex flex-wrap gap-2">
          {project.tags.map((tag, k) => (
            <span
              key={tag}
              style={{ "--k": k } as CSSProperties}
              className="tag-pill inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-3.5 py-1.5 text-[13px] font-medium text-[var(--ink)] hover:-translate-y-0.5 hover:border-[var(--a)] hover:bg-[var(--a)]/10"
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: accent }}
              />
              {tag}
            </span>
          ))}
        </div>

        {project.githubUrl ? (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View on GitHub"
            className="lnk-nudge border-b-2 border-[var(--a)] pb-1 font-semibold text-[var(--a)] transition-opacity hover:opacity-85"
          >
            <span className="roll" aria-hidden="true">
              <span>View on GitHub ↗</span>
              <span>View on GitHub ↗</span>
            </span>
          </a>
        ) : null}
      </div>
    </article>
  );
}
