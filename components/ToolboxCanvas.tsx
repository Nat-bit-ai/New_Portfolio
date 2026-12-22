"use client";

import { useEffect, useRef } from "react";
import { toolboxCategories, toolboxIconSources } from "@/data/toolbox";

interface Glyph {
  face: HTMLCanvasElement;
  levels: HTMLCanvasElement[];
}

interface Tile {
  i: number;
  x: number;
  y: number;
  sy: number;
  h: number;
}

export function ToolboxCanvas() {
  const boxRef = useRef<HTMLDivElement>(null);
  const cvRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const box = boxRef.current;
    const cv = cvRef.current;
    if (!box || !cv) return;
    const g = cv.getContext("2d");
    if (!g) return;

    const T = 160;
    const L = 20;
    const glyphs: Glyph[] = [];
    const still = window.matchMedia("(prefers-reduced-motion:reduce)").matches;

    let W = 0;
    let H = 0;
    let cols = 6;
    let pitchX = 0;
    let pitchY = 0;
    let size = 0;
    let tiles: Tile[] = [];
    let inside = false;
    let tx = 0;
    let ty = 0;
    let sx = 0;
    let sy = 0;
    let raf = 0;
    let destroyed = false;

    function makeCanvas() {
      const c = document.createElement("canvas");
      c.width = c.height = T;
      return c;
    }

    function draw(t: number) {
      if (!g || destroyed) return;
      let px: number;
      let py: number;
      if (inside) {
        px = tx;
        py = ty;
      } else {
        px = W * (0.5 + 0.38 * Math.sin(t / 1700));
        py = H * (0.5 + 0.34 * Math.sin(t / 2300 + 1));
      }
      sx += (px - sx) * 0.12;
      sy += (py - sy) * 0.12;

      g.fillStyle = "#000";
      g.fillRect(0, 0, W, H);
      const vx = W * 0.52;
      const vy = H * 0.55;
      const R = pitchX * 2.6;
      const F = 900;
      const Z = W < 600 ? 120 : 200;

      tiles.forEach((o) => {
        o.sy = o.y;
        let p = Math.max(0, 1 - Math.hypot(sx - o.x, sy - o.sy) / R);
        p = p * p * (3 - 2 * p);
        o.h += ((still ? 0.35 : p) - o.h) * (still ? 1 : 0.14);
      });

      tiles
        .slice()
        .sort(
          (a, b) =>
            Math.hypot(b.x - vx, b.sy - vy) - Math.hypot(a.x - vx, a.sy - vy)
        )
        .forEach((o) => {
          const q = glyphs[o.i];
          if (!q || o.sy < -pitchY * 1.5 || o.sy > H + pitchY * 1.5) return;
          const z = Z * (0.18 + 0.82 * o.h);
          const light = 0.38 + 0.62 * o.h;
          const n = Math.max(
            4,
            Math.min(
              36,
              Math.ceil(
                ((Math.hypot(o.x - vx, o.sy - vy) + size * 0.5) * z) /
                  (F - z) /
                  2.5
              )
            )
          );
          let x = 0;
          let y = 0;
          let w = 0;

          for (let k = 0; k <= n; k++) {
            const m = k / n;
            const s = F / (F - z * m);
            w = size * s;
            x = vx + (o.x - vx) * s - w / 2;
            y = vy + (o.sy - vy) * s - w / 2;
            if (k < n) {
              g.drawImage(
                q.levels[Math.round(light * 0.78 * Math.pow(m, 1.4) * (L - 1))],
                x,
                y,
                w,
                w
              );
            }
          }

          g.globalAlpha = 1;
          g.drawImage(q.levels[0], x, y, w, w);
          g.globalAlpha = light;
          g.drawImage(q.face, x, y, w, w);

          if (o.h > 0.2) {
            g.globalCompositeOperation = "source-atop";
            g.strokeStyle = "#fff";
            g.lineWidth = 1.5;
            g.globalAlpha = (o.h - 0.2) * 0.8;
            for (let k = 0; k < 3; k++) {
              const lx =
                x + w * (0.28 + 0.22 * k + 0.04 * Math.sin(o.i + k));
              const ly =
                y +
                w * (0.3 + 0.3 * ((t / 1400 + o.i * 0.37 + k * 0.31) % 1));
              g.beginPath();
              g.moveTo(lx, ly);
              g.lineTo(lx + w * 0.035, ly + w * 0.14);
              g.stroke();
            }
            g.globalCompositeOperation = "source-over";
          }
          g.globalAlpha = 1;
        });
    }

    toolboxIconSources.forEach((src, i) => {
      const im = new Image();
      im.onload = () => {
        if (destroyed) return;
        const c = makeCanvas();
        const x = c.getContext("2d");
        if (!x) return;
        const w = im.naturalWidth || 1;
        const h = im.naturalHeight || 1;
        const k = T / Math.max(w, h);
        x.drawImage(im, (T - w * k) / 2, (T - h * k) / 2, w * k, h * k);
        const d = x.getImageData(0, 0, T, T);
        const a = d.data;
        let hi = 0;
        for (let j = 0; j < a.length; j += 4) {
          if (a[j + 3] > 200) {
            const l = 0.3 * a[j] + 0.59 * a[j + 1] + 0.11 * a[j + 2];
            if (l > hi) hi = l;
          }
        }
        for (let j = 0; j < a.length; j += 4) {
          const l = 0.3 * a[j] + 0.59 * a[j + 1] + 0.11 * a[j + 2];
          const grey =
            Math.max(a[j], a[j + 1], a[j + 2]) -
              Math.min(a[j], a[j + 1], a[j + 2]) <
            30;
          if (hi < 80) {
            a[j] = a[j + 1] = a[j + 2] = 235;
          } else if (l < 70) {
            if (grey) {
              a[j] = a[j + 1] = a[j + 2] = 55 + l * 0.5;
            } else {
              const up = 70 / Math.max(l, 20);
              a[j] *= up;
              a[j + 1] *= up;
              a[j + 2] *= up;
            }
          }
        }
        x.putImageData(d, 0, 0);
        const levels: HTMLCanvasElement[] = [];
        for (let s = 0; s < L; s++) {
          const q = makeCanvas();
          const y = q.getContext("2d");
          if (!y) continue;
          const v = Math.round((255 * s) / (L - 1));
          y.drawImage(c, 0, 0);
          y.globalCompositeOperation = "multiply";
          y.fillStyle = `rgb(${v},${v},${v})`;
          y.fillRect(0, 0, T, T);
          y.globalCompositeOperation = "destination-in";
          y.drawImage(c, 0, 0);
          levels.push(q);
        }
        glyphs[i] = { face: c, levels };
        if (still) draw(0);
      };
      im.src = src;
    });

    function layout() {
      if (!box || !cv || !g || destroyed) return;
      const r = box.getBoundingClientRect();
      const dpr = Math.min(1.5, window.devicePixelRatio || 1);
      W = r.width;
      H = r.height;
      cv.width = W * dpr;
      cv.height = H * dpr;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      const want =
        W < 600
          ? W / 4
          : Math.min(
              150,
              Math.sqrt((W * H) / (toolboxIconSources.length * 1.08))
            );
      cols = Math.ceil(W / want);
      pitchX = W / cols;
      const rows = Math.ceil(H / (pitchX * 0.92));
      pitchY = H / rows;
      size = Math.min(pitchX, pitchY) * 0.88;
      tiles = [];
      for (let n = 0; n < cols * rows; n++) {
        tiles.push({
          i: n % toolboxIconSources.length,
          x: pitchX * ((n % cols) + 0.5),
          y: pitchY * (Math.floor(n / cols) + 0.5),
          sy: 0,
          h: 0,
        });
      }
      sx = W / 2;
      sy = H / 2;
      if (still) draw(0);
    }

    function frame(t: number) {
      if (destroyed) return;
      draw(t);
      raf = window.requestAnimationFrame(frame);
    }

    function point(e: PointerEvent) {
      if (!box) return;
      const r = box.getBoundingClientRect();
      inside = true;
      tx = e.clientX - r.left;
      ty = e.clientY - r.top;
    }

    const onLeave = () => {
      inside = false;
    };

    box.addEventListener("pointermove", point);
    box.addEventListener("pointerdown", point);
    box.addEventListener("pointerleave", onLeave);
    box.addEventListener("pointercancel", onLeave);

    const ro = new ResizeObserver(layout);
    ro.observe(box);
    layout();

    let io: IntersectionObserver | null = null;
    if (!still) {
      io = new IntersectionObserver((es) => {
        if (es[0].isIntersecting) {
          if (!raf) raf = window.requestAnimationFrame(frame);
        } else {
          window.cancelAnimationFrame(raf);
          raf = 0;
        }
      });
      io.observe(box);
    }

    return () => {
      destroyed = true;
      if (raf) window.cancelAnimationFrame(raf);
      box.removeEventListener("pointermove", point);
      box.removeEventListener("pointerdown", point);
      box.removeEventListener("pointerleave", onLeave);
      box.removeEventListener("pointercancel", onLeave);
      ro.disconnect();
      io?.disconnect();
    };
  }, []);

  return (
    <div ref={boxRef} className="tbx" id="tbx">
      <canvas ref={cvRef} aria-hidden="true" />
      <ul className="sr">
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
