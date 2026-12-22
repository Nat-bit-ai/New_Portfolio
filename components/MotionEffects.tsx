"use client";

import { useEffect, useRef, useState } from "react";

const SECTION_IDS = [
  { id: "top", label: "Top" },
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "journey", label: "Journey" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export function MotionEffects() {
  const bgRef = useRef<HTMLCanvasElement>(null);
  const progRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [activeId, setActiveId] = useState("top");

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(pointer: fine)").matches;

    // 1. Scroll progress bar & floating header
    const header = document.querySelector("header.site-header");
    const updateScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio =
        docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;

      if (progRef.current) {
        progRef.current.style.transform = `scaleX(${ratio})`;
      }
      if (header) {
        header.classList.toggle("float", scrollTop > 60);
      }

      if (!motionQuery.matches) {
        const vh = window.innerHeight;
        document.querySelectorAll<HTMLElement>("[data-x]").forEach((el) => {
          const parent = el.parentElement;
          if (!parent) return;
          const b = parent.getBoundingClientRect();
          const factor = parseFloat(el.dataset.x || "0");
          const tx = ((b.top + b.height / 2 - vh / 2) * factor).toFixed(1);
          el.style.transform = `translate3d(${tx}px, 0, 0)`;
        });
      }
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });

    // 2. Section dots & section.lined / footer.lined observer
    const sectionObservers: IntersectionObserver[] = [];

    const activeObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.target.id) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-40% 0px -45% 0px" }
    );

    SECTION_IDS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) activeObserver.observe(el);
    });
    sectionObservers.push(activeObserver);

    const lineTargets = document.querySelectorAll(
      "section.lined-section, footer.site-footer"
    );
    const lineObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("lined");
            lineObserver.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08 }
    );
    lineTargets.forEach((el) => lineObserver.observe(el));
    sectionObservers.push(lineObserver);

    // 3. Magnetic buttons & click ripples
    const magElements = Array.from(
      document.querySelectorAll<HTMLElement>("[data-mag]")
    );
    const magHandlers: Array<{
      el: HTMLElement;
      move: (e: MouseEvent) => void;
      leave: () => void;
      click: (e: MouseEvent) => void;
    }> = [];

    magElements.forEach((el) => {
      const move = (e: MouseEvent) => {
        if (motionQuery.matches || !finePointer) return;
        const rect = el.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
        el.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
      };
      const leave = () => {
        el.style.transform = "";
      };
      const click = (e: MouseEvent) => {
        if (motionQuery.matches) return;
        const rect = el.getBoundingClientRect();
        const ripple = document.createElement("span");
        ripple.className = "rp";
        ripple.style.left = `${e.clientX - rect.left}px`;
        ripple.style.top = `${e.clientY - rect.top}px`;
        el.appendChild(ripple);
        window.setTimeout(() => ripple.remove(), 700);
      };

      el.addEventListener("mousemove", move);
      el.addEventListener("mouseleave", leave);
      el.addEventListener("click", click);
      magHandlers.push({ el, move, leave, click });
    });

    // 4. Custom cursor ring (fine pointer & non-reduced-motion)
    const ring = ringRef.current;
    let cursorRaf = 0;
    let mx = -100;
    let my = -100;
    let rx = -100;
    let ry = -100;

    const onPointerMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (ring && !ring.classList.contains("on")) {
        ring.classList.add("on");
      }
      const target = e.target as HTMLElement | null;
      const interactive = target?.closest("a, button, .vis, .zc");
      if (ring) {
        ring.classList.toggle("big", Boolean(interactive));
      }
    };

    const onPointerLeave = () => {
      if (ring) ring.classList.remove("on");
    };

    const animateRing = () => {
      rx += (mx - rx) * 0.22;
      ry += (my - ry) * 0.22;
      if (ring) {
        ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      }
      cursorRaf = window.requestAnimationFrame(animateRing);
    };

    if (finePointer && !motionQuery.matches) {
      window.addEventListener("mousemove", onPointerMove, { passive: true });
      document.addEventListener("mouseleave", onPointerLeave);
      cursorRaf = window.requestAnimationFrame(animateRing);
    }

    // 5. Fixed background ambient particle canvas (#bg-canvas)
    const bgCanvas = bgRef.current;
    const ctx = bgCanvas?.getContext("2d");
    let bgRaf = 0;

    interface Dot {
      x: number;
      y: number;
      vx: number;
      vy: number;
      r: number;
    }

    let dots: Dot[] = [];
    const resizeBg = () => {
      if (!bgCanvas || !ctx) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      bgCanvas.width = Math.floor(w * dpr);
      bgCanvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(40, Math.max(16, Math.floor(w / 42)));
      dots = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        r: Math.random() * 1.4 + 0.6,
      }));
    };

    const drawBg = () => {
      if (!bgCanvas || !ctx) return;
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);
      for (const d of dots) {
        d.x += d.vx;
        d.y += d.vy;
        if (d.x < 0 || d.x > w) d.vx *= -1;
        if (d.y < 0 || d.y > h) d.vy *= -1;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(70, 200, 255, 0.28)";
        ctx.fill();
      }
      bgRaf = window.requestAnimationFrame(drawBg);
    };

    if (bgCanvas && ctx && !motionQuery.matches) {
      resizeBg();
      bgRaf = window.requestAnimationFrame(drawBg);
      window.addEventListener("resize", resizeBg);
    }

    return () => {
      window.removeEventListener("scroll", updateScroll);
      sectionObservers.forEach((o) => o.disconnect());
      magHandlers.forEach(({ el, move, leave, click }) => {
        el.removeEventListener("mousemove", move);
        el.removeEventListener("mouseleave", leave);
        el.removeEventListener("click", click);
        el.style.transform = "";
      });
      window.removeEventListener("mousemove", onPointerMove);
      document.removeEventListener("mouseleave", onPointerLeave);
      if (cursorRaf) window.cancelAnimationFrame(cursorRaf);
      window.removeEventListener("resize", resizeBg);
      if (bgRaf) window.cancelAnimationFrame(bgRaf);
    };
  }, []);

  return (
    <>
      <canvas id="bg-canvas" ref={bgRef} aria-hidden="true" />
      <div className="prog" ref={progRef} aria-hidden="true" />
      <div className="cursor-ring" ref={ringRef} aria-hidden="true" />
      <nav className="dots" aria-label="Section navigation">
        {SECTION_IDS.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            aria-label={s.label}
            title={s.label}
            className={activeId === s.id ? "on" : undefined}
          />
        ))}
      </nav>
    </>
  );
}
