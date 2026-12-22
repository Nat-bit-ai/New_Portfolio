"use client";

import { useEffect, useRef } from "react";
import { toolboxCategories } from "@/data/toolbox";

interface PillBody {
  label: string;
  color: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  w: number;
  h: number;
}

const CATEGORY_COLORS: Record<string, string> = {
  Languages: "#46c8ff",
  "Frameworks and platforms": "#8a7bff",
  "Developer tools": "#5fe3b0",
};

export function ToolboxCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let rafId = 0;
    let width = 0;
    let height = 0;
    let pointerX = -9999;
    let pointerY = -9999;

    const allSkills = toolboxCategories.flatMap((group) =>
      group.items.map((item) => ({
        label: item,
        color: CATEGORY_COLORS[group.category] || "#46c8ff",
      }))
    );

    let bodies: PillBody[] = [];

    const setup = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.font = "600 13px system-ui, -apple-system, sans-serif";

      bodies = allSkills.map((skill, idx) => {
        const textW = ctx.measureText(skill.label).width;
        const w = Math.max(68, textW + 28);
        const h = 34;
        const cols = Math.max(3, Math.floor(width / 115));
        const col = idx % cols;
        const row = Math.floor(idx / cols);
        const cellW = width / cols;
        const x = Math.min(
          width - w / 2 - 8,
          Math.max(w / 2 + 8, col * cellW + cellW / 2 + ((idx % 3) - 1) * 10)
        );
        const y = Math.min(
          height - h / 2 - 8,
          Math.max(h / 2 + 8, 42 + row * 46)
        );

        return {
          label: skill.label,
          color: skill.color,
          x,
          y,
          vx: ((idx % 5) - 2) * 0.18 || 0.2,
          vy: (((idx * 3) % 5) - 2) * 0.16 || -0.18,
          w,
          h,
        };
      });
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.font = "600 13px system-ui, -apple-system, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      const animated = !motionQuery.matches;

      for (const b of bodies) {
        if (animated) {
          const dx = b.x - pointerX;
          const dy = b.y - pointerY;
          const distSq = dx * dx + dy * dy;
          if (distSq < 110 * 110 && distSq > 1) {
            const dist = Math.sqrt(distSq);
            const force = ((110 - dist) / 110) * 0.45;
            b.vx += (dx / dist) * force;
            b.vy += (dy / dist) * force;
          }

          b.vx *= 0.992;
          b.vy *= 0.992;
          const speed = Math.hypot(b.vx, b.vy);
          if (speed > 2.2) {
            b.vx = (b.vx / speed) * 2.2;
            b.vy = (b.vy / speed) * 2.2;
          }

          b.x += b.vx;
          b.y += b.vy;

          const padX = b.w / 2 + 8;
          const padY = b.h / 2 + 8;
          if (b.x < padX) {
            b.x = padX;
            b.vx = Math.abs(b.vx);
          } else if (b.x > width - padX) {
            b.x = width - padX;
            b.vx = -Math.abs(b.vx);
          }

          if (b.y < padY) {
            b.y = padY;
            b.vy = Math.abs(b.vy);
          } else if (b.y > height - padY) {
            b.y = height - padY;
            b.vy = -Math.abs(b.vy);
          }
        }

        const rx = b.x - b.w / 2;
        const ry = b.y - b.h / 2;
        const r = b.h / 2;

        ctx.beginPath();
        ctx.roundRect(rx, ry, b.w, b.h, r);
        ctx.fillStyle = "rgba(15, 22, 38, 0.88)";
        ctx.fill();
        ctx.lineWidth = 1.25;
        ctx.strokeStyle = `${b.color}66`;
        ctx.stroke();

        ctx.fillStyle = "#eaf0fa";
        ctx.fillText(b.label, b.x, b.y + 0.5);
      }

      if (animated) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointerX = e.clientX - rect.left;
      pointerY = e.clientY - rect.top;
    };

    const onPointerLeave = () => {
      pointerX = -9999;
      pointerY = -9999;
    };

    const onMotionChange = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      drawFrame();
    };

    setup();
    drawFrame();

    container.addEventListener("pointermove", onPointerMove, { passive: true });
    container.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("resize", setup);
    motionQuery.addEventListener("change", onMotionChange);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("resize", setup);
      motionQuery.removeEventListener("change", onMotionChange);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative mx-auto my-6 h-[360px] w-full overflow-hidden rounded-3xl border border-[var(--line)] bg-[#03060c] sm:h-[420px]"
    >
      <canvas ref={canvasRef} aria-hidden="true" className="block h-full w-full" />
      <ul className="sr-only">
        {toolboxCategories.flatMap((group) =>
          group.items.map((item) => (
            <li key={`${group.category}-${item}`}>
              {item} ({group.category})
            </li>
          ))
        )}
      </ul>
    </div>
  );
}
