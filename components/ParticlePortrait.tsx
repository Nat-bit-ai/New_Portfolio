"use client";

import { useEffect, useRef } from "react";

export function ParticlePortrait() {
  const boxRef = useRef<HTMLDivElement>(null);
  const cvRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const box = boxRef.current;
    const cv = cvRef.current;
    if (!box || !cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const img = new Image();
    let W = 0;
    let H = 0;
    let dpr = 1;
    let N = 0;
    let hx: Float32Array = new Float32Array(0);
    let hy: Float32Array = new Float32Array(0);
    let x: Float32Array = new Float32Array(0);
    let y: Float32Array = new Float32Array(0);
    let vx: Float32Array = new Float32Array(0);
    let vy: Float32Array = new Float32Array(0);
    let br: Float32Array = new Float32Array(0);
    let sz: Uint8Array = new Uint8Array(0);
    let delay: Float32Array = new Float32Array(0);
    let imgData: ImageData | null = null;
    let buf: Uint8ClampedArray = new Uint8ClampedArray(0);
    let vis = false;
    let running = false;
    let rafId = 0;
    let rt = 0;
    let destroyed = false;

    const mouse = { x: -9999, y: -9999, down: false };
    let t0 = 0;
    let introDone = false;
    const DUR = 1500;
    const END = 2800;

    function build() {
      if (!box || !cv || !ctx || destroyed) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const s = Math.max(200, Math.floor(box.clientWidth * dpr));
      W = cv.width = s;
      H = cv.height = s;
      imgData = ctx.createImageData(W, H);
      buf = imgData.data;
      const side = W * 0.98;
      const ox = (W - side) / 2;
      const oy = (H - side) / 2;
      const R = 720;
      const off = document.createElement("canvas");
      off.width = off.height = R;
      const o = off.getContext("2d");
      if (!o) return;
      o.drawImage(img, 0, 0, R, R);
      const d = o.getImageData(0, 0, R, R).data;
      const step = Math.max(2, Math.round(R / (side / (2.1 * dpr))));
      const px: number[] = [];
      const py: number[] = [];
      const pb: number[] = [];

      for (let j = 0; j < R; j += step) {
        for (let i = 0; i < R; i += step) {
          const ink = 1 - d[(j * R + i) * 4] / 255;
          if (ink > 0.25 && Math.random() < Math.min(1, ink * 1.15)) {
            px.push(ox + ((i + Math.random() * step) / R) * side);
            py.push(oy + ((j + Math.random() * step) / R) * side);
            pb.push(0.55 + ink * 0.45);
          }
        }
      }

      N = px.length;
      hx = Float32Array.from(px);
      hy = Float32Array.from(py);
      br = Float32Array.from(pb);
      x = new Float32Array(N);
      y = new Float32Array(N);
      vx = new Float32Array(N);
      vy = new Float32Array(N);
      sz = new Uint8Array(N);
      delay = new Float32Array(N);

      for (let k = 0; k < N; k++) {
        x[k] = hx[k];
        y[k] = hy[k];
        delay[k] =
          Math.max(0, 1 - hy[k] / H) * 900 + Math.random() * 350;
        sz[k] = Math.random() < 0.18 ? 2 : 1;
      }
    }

    function frame() {
      if (!vis || destroyed || !ctx || !imgData) {
        running = false;
        return;
      }
      const rad = W * 0.2;
      const rad2 = rad * rad;
      buf.fill(0);
      const now = performance.now();
      if (!t0) t0 = now + 150;
      const el = now - t0;
      if (reduce || el > END) introDone = true;

      for (let k = 0; k < N; k++) {
        const q = introDone
          ? 1
          : Math.min(1, Math.max(0, (el - delay[k]) / DUR));
        if (q <= 0) continue;
        let al = 1;
        let tint = 0;

        if (q < 1) {
          const left = Math.pow(1 - q, 3);
          x[k] = hx[k] + Math.sin((hy[k] / H) * 7 + q * 3) * left * W * 0.09;
          y[k] = hy[k] + left * H * 0.2;
          vx[k] = vy[k] = 0;
          al = Math.min(1, q * 2.5);
          tint = (1 - q) * 150;
        } else {
          let ax = (hx[k] - x[k]) * 0.035;
          let ay = (hy[k] - y[k]) * 0.035;
          const dx = x[k] - mouse.x;
          const dy = y[k] - mouse.y;
          const dd = dx * dx + dy * dy;
          if (dd < rad2) {
            const dist = Math.sqrt(dd) + 0.001;
            const f = (1 - dist / rad) * (mouse.down ? 9 : 3.2) * dpr;
            ax += (dx / dist) * f;
            ay += (dy / dist) * f;
          }
          vx[k] = (vx[k] + ax) * 0.86;
          vy[k] = (vy[k] + ay) * 0.86;
          x[k] += vx[k];
          y[k] += vy[k];
        }

        const pxi = x[k] | 0;
        const pyi = y[k] | 0;
        if (pxi < 0 || pyi < 0 || pxi >= W - 2 || pyi >= H - 2) continue;
        const sp = Math.min(1, (Math.abs(vx[k]) + Math.abs(vy[k])) * 0.06);
        const isLight =
          document.documentElement.getAttribute("data-theme") === "light";
        let r: number;
        let v: number;
        let b: number;
        let alphaByte: number;
        if (isLight) {
          const strength = Math.min(1, Math.max(0, (br[k] - 0.5) * 2));
          r = Math.round(15 * (1 - sp * 0.3));
          v = Math.round(26 + sp * 85);
          b = Math.round(48 + sp * 130);
          alphaByte = Math.round(al * (150 + strength * 105));
        } else {
          v = Math.min(255, br[k] * 215 + sp * 40) | 0;
          r = Math.max(0, v - sp * 110 - tint) | 0;
          b = Math.min(255, v + sp * 40) | 0;
          alphaByte = (al * 255) | 0;
        }
        const s = sz[k] * dpr > 1.5 ? 2 : 1;

        for (let a = 0; a < s; a++) {
          for (let c = 0; c < s; c++) {
            const i = ((pyi + c) * W + pxi + a) * 4;
            if (isLight ? alphaByte > buf[i + 3] : v > buf[i + 1]) {
              buf[i] = r;
              buf[i + 1] = v;
              buf[i + 2] = b;
              buf[i + 3] = alphaByte;
            }
          }
        }
      }

      ctx.putImageData(imgData, 0, 0);
      rafId = window.requestAnimationFrame(frame);
    }

    function start() {
      if (!running && vis && !destroyed) {
        running = true;
        rafId = window.requestAnimationFrame(frame);
      }
    }

    function track(e: PointerEvent) {
      if (!cv) return;
      const r = cv.getBoundingClientRect();
      if (!r.width || !r.height) return;
      mouse.x = ((e.clientX - r.left) / r.width) * W;
      mouse.y = ((e.clientY - r.top) / r.height) * H;
    }

    function inside(e: PointerEvent) {
      if (!cv) return false;
      const r = cv.getBoundingClientRect();
      return (
        e.clientX >= r.left &&
        e.clientX <= r.right &&
        e.clientY >= r.top &&
        e.clientY <= r.bottom
      );
    }

    const onLeave = () => {
      mouse.x = mouse.y = -9999;
    };

    const onDown = (e: PointerEvent) => {
      track(e);
      const target = e.target as HTMLElement | null;
      if (
        !inside(e) ||
        (target?.closest && target.closest("a,button,input,textarea"))
      ) {
        return;
      }
      mouse.down = true;
      if (!reduce) {
        for (let k = 0; k < N; k++) {
          const an = Math.random() * 6.283;
          const s = (6 + Math.random() * 22) * dpr;
          vx[k] += Math.cos(an) * s;
          vy[k] += Math.sin(an) * s;
        }
      }
    };

    const onUp = () => {
      mouse.down = false;
    };

    window.addEventListener("pointermove", track, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);

    let io: IntersectionObserver | null = null;
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver((en) => {
        vis = en[0].isIntersecting;
        if (vis) start();
      });
      io.observe(box);
    } else {
      vis = true;
    }

    let ro: ResizeObserver | null = null;
    if ("ResizeObserver" in window) {
      ro = new ResizeObserver(() => {
        window.clearTimeout(rt);
        rt = window.setTimeout(() => {
          if (img.complete && img.naturalWidth) build();
        }, 150);
      });
      ro.observe(box);
    }

    img.onload = () => {
      if (destroyed) return;
      build();
      start();
    };
    img.src = "/images/portrait.png";

    return () => {
      destroyed = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      window.clearTimeout(rt);
      window.removeEventListener("pointermove", track);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      io?.disconnect();
      ro?.disconnect();
    };
  }, []);

  return (
    <div
      ref={boxRef}
      className="pp"
      role="img"
      aria-label="Particle portrait of Natnael Zerhiun"
    >
      <canvas ref={cvRef} id="ppc" />
    </div>
  );
}
