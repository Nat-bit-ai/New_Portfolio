"use client";

import { useEffect } from "react";

export function PortfolioEffects() {
  useEffect(() => {
    const rm = window.matchMedia("(prefers-reduced-motion:reduce)").matches;
    const fine = window.matchMedia("(pointer:fine)").matches;
    const $ = (s: string, root: ParentNode = document): HTMLElement[] =>
      Array.prototype.slice.call(root.querySelectorAll(s));
    const clamp = (v: number, a: number, b: number) =>
      Math.max(a, Math.min(b, v));

    const cleanups: Array<() => void> = [];
    const timers: number[] = [];
    const rafIds: number[] = [];

    // 1. Split headings into masked characters (after mount to avoid hydration mismatch)
    const rn = () => Math.round((Math.random() - 0.5) * 160);
    const spOriginals: Array<{ el: HTMLElement; text: string }> = [];
    $(".sp").forEach((el) => {
      const t = (el.textContent || "").trim();
      spOriginals.push({ el, text: t });
      let n = 0;
      el.setAttribute("aria-label", t);
      el.innerHTML = t
        .split(" ")
        .map(
          (w) =>
            '<span class="w" aria-hidden="true">' +
            w
              .split("")
              .map(
                (ch) =>
                  '<span class="c"><i style="--i:' +
                  n++ +
                  ";--sx:" +
                  rn() +
                  "px;--sy:" +
                  rn() +
                  "px;--sr:" +
                  Math.round(rn() / 2) +
                  'deg">' +
                  ch +
                  "</i></span>"
              )
              .join("") +
            "</span>"
        )
        .join(" ");
      if (el.dataset.b) el.style.setProperty("--b", `${el.dataset.b}ms`);
    });
    cleanups.push(() => {
      spOriginals.forEach(({ el, text }) => {
        el.classList.remove("in");
        el.textContent = text;
      });
    });

    // 2. Hero characters rise once fonts are ready
    const intro = () => {
      $("[data-hero]").forEach((e) => e.classList.add("in"));
    };
    (document.fonts && document.fonts.ready
      ? document.fonts.ready
      : Promise.resolve()
    ).then(() => {
      timers.push(window.setTimeout(intro, 150));
    });
    timers.push(window.setTimeout(intro, 1800));

    // 3. IntersectionObservers
    const io = new IntersectionObserver(
      (es) => {
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    $("[data-io],.rv").forEach((e) => io.observe(e));

    const io2 = new IntersectionObserver(
      (es) => {
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("lined");
            io2.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -15% 0px" }
    );
    $("section").forEach((e) => io2.observe(e));

    const io3 = new IntersectionObserver(
      (es) => {
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("lined");
            io3.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    $("footer").forEach((e) => io3.observe(e));

    cleanups.push(() => {
      io.disconnect();
      io2.disconnect();
      io3.disconnect();
    });

    // 4. Link text roll & stagger indices
    const lnkOriginals: Array<{ el: HTMLElement; text: string }> = [];
    $(".lnk").forEach((a) => {
      const t = (a.textContent || "").trim();
      lnkOriginals.push({ el: a, text: t });
      a.setAttribute("aria-label", t);
      a.innerHTML = `<span class="roll" aria-hidden="true"><span>${t}</span><span>${t}</span></span>`;
    });
    cleanups.push(() => {
      lnkOriginals.forEach(({ el, text }) => {
        el.textContent = text;
      });
    });

    $(".cta>*,.row>*").forEach((e, i) => {
      const parent = e.parentNode as HTMLElement | null;
      const k =
        parent && parent.classList.contains("row")
          ? Array.prototype.indexOf.call(parent.children, e)
          : i;
      e.style.setProperty("--k", String(k));
    });

    $(".tags").forEach((c) => {
      Array.prototype.forEach.call(c.children, (x: HTMLElement, i: number) => {
        x.style.setProperty("--k", String(i));
      });
    });

    // 5. Click ripple on non-hero/header buttons
    $(".btn,.ghost")
      .filter((e) => !e.closest(".hero,header"))
      .forEach((el) => {
        const onClick = (e: MouseEvent) => {
          const r = el.getBoundingClientRect();
          const p = document.createElement("span");
          p.className = "rp";
          p.style.left = `${e.clientX - r.left}px`;
          p.style.top = `${e.clientY - r.top}px`;
          el.appendChild(p);
          timers.push(window.setTimeout(() => p.remove(), 750));
        };
        el.addEventListener("click", onClick);
        cleanups.push(() => el.removeEventListener("click", onClick));
      });

    // 6. Scroll effects, zigzag journey, section dots, back-to-top, parallax
    $("h2 .sp").forEach((e, i) => {
      e.dataset.x = i % 2 ? ".1" : "-.1";
    });
    const prog = document.getElementById("prog");
    const xs = $("[data-x]");
    let sp = 0;
    let tick = 0;
    const hd = document.querySelector("header");

    const zzs = $(".zz").map((z) => ({
      el: z,
      f: z.querySelector(".zf") as HTMLElement | null,
      its: $(".zi", z),
    }));

    function countTo(el: HTMLElement, y: number) {
      const t0 = performance.now();
      (function f(t: number) {
        const p = clamp((t - t0) / 1000, 0, 1);
        el.textContent = String(Math.round(y - 40 * Math.pow(1 - p, 3)));
        if (p < 1) rafIds.push(window.requestAnimationFrame(f));
      })(t0);
    }

    function doZ() {
      const vh = window.innerHeight;
      zzs.forEach((z) => {
        const b = z.el.getBoundingClientRect();
        const h = clamp(vh * 0.6 - b.top, 0, b.height);
        if (z.f) z.f.style.height = `${h}px`;
        z.its.forEach((it) => {
          const on = it.offsetTop + it.offsetHeight / 2 <= h;
          it.classList.toggle("on", on);
          if (on && !it.dataset.c) {
            it.dataset.c = "1";
            if (!rm) {
              const n = it.querySelector(".zn") as HTMLElement | null;
              if (n && n.dataset.y) countTo(n, +n.dataset.y);
            }
          }
        });
      });
    }

    $(".zc").forEach((el) => {
      const onMove = (e: MouseEvent) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - r.left}px`);
        el.style.setProperty("--my", `${e.clientY - r.top}px`);
      };
      el.addEventListener("mousemove", onMove);
      cleanups.push(() => el.removeEventListener("mousemove", onMove));
    });

    const pc = document.getElementById("pc") as SVGCircleElement | null;
    const topb = document.getElementById("top2");
    const bands = $(".band:not(.alt)");
    const pj = $(".proj").map((p) => ({
      p,
      v: p.querySelector(".vis") as HTMLElement | null,
      t: p.querySelector(".rv") as HTMLElement | null,
    }));
    const dots = $(".dots a");
    const dotsWrap = document.querySelector(".dots");
    const secs = [
      document.querySelector(".hero"),
      document.getElementById("about"),
      document.getElementById("work"),
      document.getElementById("journey"),
      document.getElementById("education"),
      document.getElementById("contact"),
    ];

    function doExtra() {
      doZ();
      const vh = window.innerHeight;
      let k = 0;
      secs.forEach((e, i) => {
        if (e && e.getBoundingClientRect().top <= vh * 0.5) k = i;
      });
      if (dotsWrap) dotsWrap.classList.toggle("off", k === 0);
      dots.forEach((d, i) => d.classList.toggle("on", i === k));

      const sp2 = clamp(
        window.scrollY / Math.max(1, document.body.scrollHeight - vh),
        0,
        1
      );
      if (pc) pc.style.strokeDashoffset = (144.5 * (1 - sp2)).toFixed(1);
      if (topb) topb.classList.toggle("show", window.scrollY > 400);

      bands.forEach((b) => {
        const r = b.getBoundingClientRect();
        const child = b.firstElementChild as HTMLElement | null;
        if (child) {
          child.style.setProperty(
            "--f",
            rm
              ? "160vw"
              : `${(clamp((vh - r.top) / (vh + r.height), 0, 1) * 150).toFixed(0)}vw`
          );
        }
      });

      if (rm) return;
      pj.forEach((o) => {
        const b = o.p.getBoundingClientRect();
        const c = b.top + b.height / 2 - vh / 2;
        if (o.v) o.v.style.translate = `0 ${(c * -0.07).toFixed(1)}px`;
        if (o.t) o.t.style.translate = `0 ${(c * 0.05).toFixed(1)}px`;
      });
    }

    function onScroll() {
      tick = 0;
      doExtra();
      if (hd) hd.classList.toggle("float", window.scrollY > 80);
      const vh = window.innerHeight;
      const max = Math.max(1, document.body.scrollHeight - vh);
      sp = clamp(window.scrollY / max, 0, 1);
      if (prog) prog.style.transform = `scaleX(${sp})`;
      if (!rm) {
        xs.forEach((el) => {
          const parent = el.parentNode as HTMLElement | null;
          if (!parent) return;
          const b = parent.getBoundingClientRect();
          const factor = parseFloat(el.dataset.x || "0");
          el.style.transform = `translate3d(${((b.top + b.height / 2 - vh / 2) * factor).toFixed(1)}px,0,0)`;
        });
      }
    }

    const onScrollRaf = () => {
      if (!tick) {
        tick = 1;
        rafIds.push(window.requestAnimationFrame(onScroll));
      }
    };
    window.addEventListener("scroll", onScrollRaf, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
    cleanups.push(() => {
      window.removeEventListener("scroll", onScrollRaf);
      window.removeEventListener("resize", onScroll);
    });

    // 7. Magnetic buttons & 3D tilt + spotlight
    if (!rm) {
      $("[data-mag]").forEach((el) => {
        const onMove = (e: MouseEvent) => {
          const r = el.getBoundingClientRect();
          el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.28}px,${(e.clientY - r.top - r.height / 2) * 0.4}px)`;
        };
        const onLeave = () => {
          el.style.transform = "";
        };
        el.addEventListener("mousemove", onMove);
        el.addEventListener("mouseleave", onLeave);
        cleanups.push(() => {
          el.removeEventListener("mousemove", onMove);
          el.removeEventListener("mouseleave", onLeave);
          el.style.transform = "";
        });
      });

      $(".vis").forEach((el) => {
        const onMove = (e: MouseEvent) => {
          const r = el.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width;
          const y = (e.clientY - r.top) / r.height;
          el.style.setProperty("--ry", `${((x - 0.5) * 14).toFixed(2)}deg`);
          el.style.setProperty("--rx", `${((0.5 - y) * 12).toFixed(2)}deg`);
          el.style.setProperty("--mx", `${x * 100}%`);
          el.style.setProperty("--my", `${y * 100}%`);
        };
        const onLeave = () => {
          el.style.setProperty("--rx", "0deg");
          el.style.setProperty("--ry", "0deg");
        };
        el.addEventListener("mousemove", onMove);
        el.addEventListener("mouseleave", onLeave);
        cleanups.push(() => {
          el.removeEventListener("mousemove", onMove);
          el.removeEventListener("mouseleave", onLeave);
        });
      });
    }

    // 8. Cursor ring + 7-dot trail
    const ring = document.getElementById("ring");
    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 3;
    let rx = mx;
    let ry = my;

    if (ring) {
      ring.innerHTML = "<span></span>";
      if (fine && !rm) {
        const onMove = (e: MouseEvent) => {
          mx = e.clientX;
          my = e.clientY;
          ring.classList.add("on");
        };
        const onOver = (e: MouseEvent) => {
          const t = e.target as HTMLElement | null;
          if (!t) return;
          const l = t.closest(".lnk") ? "Open" : "";
          if (ring.firstChild) ring.firstChild.textContent = l;
          ring.classList.toggle("lab", !!l);
          ring.classList.toggle(
            "big",
            !l && !!t.closest("a,button,[data-mag],.vis")
          );
        };
        window.addEventListener("mousemove", onMove);
        document.addEventListener("mouseover", onOver);
        cleanups.push(() => {
          window.removeEventListener("mousemove", onMove);
          document.removeEventListener("mouseover", onOver);
          ring.classList.remove("on", "lab", "big");
        });
      }
    }

    const TR: Array<{ el: HTMLElement; x: number; y: number }> = [];
    let TRon = 0;
    if (fine && !rm) {
      for (let q = 0; q < 7; q++) {
        const td = document.createElement("i");
        td.className = "trd";
        td.style.width = td.style.height = `${9 - q}px`;
        td.style.margin = `${-(9 - q) / 2}px`;
        document.body.appendChild(td);
        TR.push({ el: td, x: mx, y: my });
      }
      const onTrMove = () => {
        TRon = 1;
      };
      window.addEventListener("mousemove", onTrMove);
      cleanups.push(() => {
        window.removeEventListener("mousemove", onTrMove);
        TR.forEach((t) => t.el.remove());
      });
    }

    // 9. Background canvas (#bg): connected particles, pointer glow, shooting stars, scroll color shift
    const bgCv = document.getElementById("bg") as HTMLCanvasElement | null;
    const bgCx = bgCv?.getContext("2d");
    interface BgParticle {
      x: number;
      y: number;
      vx: number;
      vy: number;
    }
    interface Star {
      x: number;
      y: number;
      vx: number;
      vy: number;
      l: number;
    }
    let W = 0;
    let H = 0;
    let P: BgParticle[] = [];
    let S: Star[] = [];
    let gx = mx;
    let gy = my;
    let bgRaf = 0;

    function sizeBg() {
      if (!bgCv || !bgCx) return;
      const d = Math.min(2, window.devicePixelRatio || 1);
      W = window.innerWidth;
      H = window.innerHeight;
      bgCv.width = W * d;
      bgCv.height = H * d;
      bgCx.setTransform(d, 0, 0, d, 0, 0);
      P = [];
      for (
        let i = 0, n = Math.min(85, Math.round((W * H) / 15000));
        i < n;
        i++
      ) {
        P.push({
          x: Math.random() * W,
          y: Math.random() * H,
          vx: (Math.random() - 0.5) * 0.4,
          vy: (Math.random() - 0.5) * 0.4,
        });
      }
    }

    const mixc = (a: number, b: number, t: number) => a + (b - a) * t;
    function col() {
      if (document.documentElement.getAttribute("data-theme") === "light") {
        return "10,111,176";
      }
      const t = sp < 0.5 ? sp * 2 : (sp - 0.5) * 2;
      const c =
        sp < 0.5
          ? [mixc(70, 140, t), mixc(200, 120, t), 255]
          : [mixc(140, 255, t), mixc(120, 122, t), mixc(255, 170, t)];
      return c.map(Math.round).join(",");
    }

    function drawBg() {
      if (!bgCx) return;
      const C = col();
      bgCx.clearRect(0, 0, W, H);
      gx += (mx - gx) * 0.06;
      gy += (my - gy) * 0.06;
      const g = bgCx.createRadialGradient(gx, gy, 0, gx, gy, 420);
      g.addColorStop(0, `rgba(${C},.15)`);
      g.addColorStop(1, `rgba(${C},0)`);
      bgCx.fillStyle = g;
      bgCx.fillRect(0, 0, W, H);

      if (!rm) {
        if (sp > 0.03 && Math.random() < 0.006) {
          S.push({
            x: Math.random() * W,
            y: -20,
            vx: -(4 + Math.random() * 4),
            vy: 5 + Math.random() * 4,
            l: 1,
          });
        }
        S = S.filter((t) => t.l > 0);
        S.forEach((t) => {
          t.x += t.vx;
          t.y += t.vy;
          t.l -= 0.012;
          const g2 = bgCx.createLinearGradient(
            t.x,
            t.y,
            t.x - t.vx * 9,
            t.y - t.vy * 9
          );
          g2.addColorStop(0, `rgba(255,255,255,${(t.l * 0.9).toFixed(2)})`);
          g2.addColorStop(1, `rgba(${C},0)`);
          bgCx.strokeStyle = g2;
          bgCx.lineWidth = 1.6;
          bgCx.beginPath();
          bgCx.moveTo(t.x, t.y);
          bgCx.lineTo(t.x - t.vx * 9, t.y - t.vy * 9);
          bgCx.stroke();
        });
        bgCx.lineWidth = 1;
      }

      for (let i = 0; i < P.length; i++) {
        const a = P[i];
        if (!rm) {
          a.x += a.vx;
          a.y += a.vy;
          if (a.x < 0 || a.x > W) a.vx *= -1;
          if (a.y < 0 || a.y > H) a.vy *= -1;
          const dx = a.x - mx;
          const dy = a.y - my;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 150 && d > 0) {
            a.x += (dx / d) * (150 - d) * 0.02;
            a.y += (dy / d) * (150 - d) * 0.02;
          }
        }
        bgCx.fillStyle = `rgba(${C},.6)`;
        bgCx.beginPath();
        bgCx.arc(a.x, a.y, 1.4, 0, 6.283);
        bgCx.fill();

        for (let j = i + 1; j < P.length; j++) {
          const b = P[j];
          const ex = a.x - b.x;
          const ey = a.y - b.y;
          const q = ex * ex + ey * ey;
          if (q < 16900) {
            bgCx.strokeStyle = `rgba(${C},${((1 - Math.sqrt(q) / 130) * 0.2).toFixed(3)})`;
            bgCx.beginPath();
            bgCx.moveTo(a.x, a.y);
            bgCx.lineTo(b.x, b.y);
            bgCx.stroke();
          }
        }
      }

      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      let px = rx;
      let py = ry;
      TR.forEach((t, i) => {
        t.x += (px - t.x) * 0.35;
        t.y += (py - t.y) * 0.35;
        t.el.style.transform = `translate(${t.x.toFixed(1)}px,${t.y.toFixed(1)}px)`;
        t.el.style.opacity = String(
          TRon && window.scrollY > window.innerHeight * 0.7
            ? (0.55 - i * 0.07).toFixed(2)
            : 0
        );
        px = t.x;
        py = t.y;
      });
      if (ring) {
        ring.style.transform = `translate(${rx.toFixed(1)}px,${ry.toFixed(1)}px)`;
      }
      if (!rm) bgRaf = window.requestAnimationFrame(drawBg);
    }

    if (bgCv && bgCx) {
      sizeBg();
      window.addEventListener("resize", sizeBg);
      drawBg();
      cleanups.push(() => {
        window.removeEventListener("resize", sizeBg);
        if (bgRaf) window.cancelAnimationFrame(bgRaf);
      });
    }

    // 10. Click confetti
    const fx = document.createElement("canvas");
    fx.setAttribute("aria-hidden", "true");
    fx.style.cssText =
      "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:90";
    document.body.appendChild(fx);
    const fc = fx.getContext("2d");
    interface Confetti {
      x: number;
      y: number;
      vx: number;
      vy: number;
      r: number;
      vr: number;
      s: number;
      c: string;
      l: number;
    }
    let B: Confetti[] = [];
    let fon = 0;
    let fxRaf = 0;
    const fcol = ["#46c8ff", "#8a7bff", "#ff7a59", "#ffffff"];

    function fsize() {
      fx.width = window.innerWidth;
      fx.height = window.innerHeight;
    }
    fsize();
    window.addEventListener("resize", fsize);

    function fly() {
      if (!fc) return;
      fc.clearRect(0, 0, fx.width, fx.height);
      B = B.filter((p) => p.l > 0);
      B.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.14;
        p.vx *= 0.985;
        p.r += p.vr;
        p.l -= 0.012;
        fc.save();
        fc.globalAlpha = Math.max(0, p.l);
        fc.translate(p.x, p.y);
        fc.rotate(p.r);
        fc.fillStyle = p.c;
        fc.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2);
        fc.restore();
      });
      if (B.length) fxRaf = window.requestAnimationFrame(fly);
      else fon = 0;
    }

    const onConfettiClick = (e: MouseEvent) => {
      const t = e.target as HTMLElement | null;
      if (rm || (t && t.closest(".hero,header,.pp"))) return;
      for (let i = 0; i < 28; i++) {
        const a = Math.random() * 6.283;
        const v = 2 + Math.random() * 5;
        B.push({
          x: e.clientX,
          y: e.clientY,
          vx: Math.cos(a) * v,
          vy: Math.sin(a) * v - 2,
          r: Math.random() * 6,
          vr: (Math.random() - 0.5) * 0.4,
          s: 5 + Math.random() * 7,
          c: fcol[i % 4],
          l: 1,
        });
      }
      if (!fon) {
        fon = 1;
        fxRaf = window.requestAnimationFrame(fly);
      }
    };
    window.addEventListener("click", onConfettiClick);
    cleanups.push(() => {
      window.removeEventListener("resize", fsize);
      window.removeEventListener("click", onConfettiClick);
      if (fxRaf) window.cancelAnimationFrame(fxRaf);
      fx.remove();
    });

    // 11. White fluid ink trail in Hero only (#ink)
    if (!rm) {
      const inkCv = document.getElementById("ink") as HTMLCanvasElement | null;
      const inkC = inkCv?.getContext("2d");
      const heroEl = document.querySelector(".hero");
      const headEl = document.querySelector("header");
      if (inkCv && inkC && heroEl && headEl) {
        interface InkPt {
          x: number;
          y: number;
          t: number;
          r: number;
          s: number;
        }
        const pts: InkPt[] = [];
        let inkRun = 0;
        let inkRaf = 0;
        const LIFE = 750;
        let iW = 0;
        let iH = 0;
        let ipx = -1;
        let ipy = -1;

        const sizeInk = () => {
          const d = Math.min(2, window.devicePixelRatio || 1);
          iW = inkCv.clientWidth;
          iH = inkCv.clientHeight;
          inkCv.width = iW * d;
          inkCv.height = iH * d;
          inkC.setTransform(d, 0, 0, d, 0, 0);
        };
        sizeInk();
        window.addEventListener("resize", sizeInk);

        const inHero = (x: number, y: number) => {
          const r = heroEl.getBoundingClientRect();
          return (
            y >= headEl.getBoundingClientRect().bottom && y < r.bottom && x >= 0
          );
        };

        const swapRing = () => {
          if (ring) {
            ring.style.visibility =
              ipx >= 0 && inHero(ipx, ipy) ? "hidden" : "";
          }
        };
        window.addEventListener("scroll", swapRing, { passive: true });

        const drawInk = (now: number) => {
          inkC.clearRect(0, 0, iW, iH);
          inkC.fillStyle = "#fff";
          while (pts.length && now - pts[0].t > LIFE) pts.shift();
          const top = headEl.getBoundingClientRect().bottom;
          const bot = heroEl.getBoundingClientRect().bottom;
          inkC.save();
          inkC.beginPath();
          inkC.rect(0, top, iW, Math.max(0, bot - top));
          inkC.clip();
          inkC.beginPath();
          for (let i = 0; i < pts.length; i++) {
            const p = pts[i];
            const age = Math.max(0, (now - p.t) / LIFE);
            const r =
              p.r *
              (1 - age * age) *
              (1 +
                0.16 * Math.sin(i * 0.45 + now * 0.008) +
                0.07 * Math.sin(p.s + now * 0.012));
            const x = p.x + Math.sin(p.s + now * 0.004) * age * 10;
            const y = p.y + Math.cos(p.s + now * 0.005) * age * 10;
            if (r > 0.5) {
              inkC.moveTo(x + r, y);
              inkC.arc(x, y, r, 0, 6.2832);
            }
          }
          inkC.fill();
          inkC.restore();
          if (pts.length) inkRaf = window.requestAnimationFrame(drawInk);
          else inkRun = 0;
        };

        const addInk = (x: number, y: number) => {
          ipx = x;
          ipy = y;
          swapRing();
          if (!inHero(x, y)) return;
          const t = performance.now();
          const l = pts[pts.length - 1];
          const d = l ? Math.hypot(x - l.x, y - l.y) : 0;
          const fresh = !l || t - l.t > 120;
          const n = fresh ? 1 : Math.max(1, Math.ceil(d / 6));
          const r = Math.min(46, 18 + d * 0.5);
          for (let i = 1; i <= n; i++) {
            const k = i / n;
            pts.push({
              x: fresh ? x : l.x + (x - l.x) * k,
              y: fresh ? y : l.y + (y - l.y) * k,
              t,
              r,
              s: Math.random() * 6.28,
            });
          }
          if (pts.length > 500) pts.splice(0, pts.length - 500);
          if (!inkRun) {
            inkRun = 1;
            inkRaf = window.requestAnimationFrame(drawInk);
          }
        };

        const onInkMouse = (e: MouseEvent) => addInk(e.clientX, e.clientY);
        const onInkTouch = (e: TouchEvent) => {
          if (e.touches[0]) addInk(e.touches[0].clientX, e.touches[0].clientY);
        };
        window.addEventListener("mousemove", onInkMouse, { passive: true });
        window.addEventListener("touchmove", onInkTouch, { passive: true });

        cleanups.push(() => {
          window.removeEventListener("resize", sizeInk);
          window.removeEventListener("scroll", swapRing);
          window.removeEventListener("mousemove", onInkMouse);
          window.removeEventListener("touchmove", onInkTouch);
          if (inkRaf) window.cancelAnimationFrame(inkRaf);
          if (ring) ring.style.visibility = "";
        });
      }
    }

    // 12. Brush-stroke page wipe (#wipe, #card)
    const svg = document.getElementById("wipe");
    const card = document.getElementById("card");
    if (svg && card) {
      let busy = false;
      let wipeRaf = 0;
      const paths = Array.prototype.slice.call(
        svg.querySelectorAll("path")
      ) as SVGPathElement[];
      const len = paths.map((p) => p.getTotalLength());
      const IN = 850;
      const HOLD = 400;
      const OUT = 600;
      const READ = 650;
      const THIN = [34, 26];
      const THICK = [118, 128];
      const NAMES: Record<string, string> = {
        top: "Home",
        work: "Work",
        journey: "Journey",
        education: "Education",
        about: "About",
        contact: "Contact",
      };
      if (document.fonts && document.fonts.load) {
        document.fonts.load("800 100px 'Barlow Condensed'");
      }
      const ease = (t: number) => {
        const clamped = Math.max(0, Math.min(1, t));
        return clamped < 0.5
          ? 2 * clamped * clamped
          : 1 - Math.pow(-2 * clamped + 2, 2) / 2;
      };
      const paint = (head: number, tail: number) => {
        paths.forEach((p, i) => {
          const L = len[i];
          const h = ease(head);
          const t = ease(tail);
          const w = THIN[i] + (THICK[i] - THIN[i]) * (h * (1 - t));
          p.style.strokeWidth = String(w);
          p.style.strokeDasharray = `${Math.max(0, (h - t) * L)} ${L * 3}`;
          p.style.strokeDashoffset = String(-t * L);
          p.style.visibility = h - t > 0.001 ? "visible" : "hidden";
        });
      };
      const wipe = (swap: () => void, done: () => void) => {
        const start = performance.now();
        let swapped = false;
        svg.classList.add("on");
        paint(0, 0);
        const step = (now: number) => {
          const ms = now - start;
          if (!swapped && ms >= IN + HOLD / 2) {
            swapped = true;
            swap();
          }
          paint(ms / IN, (ms - IN - HOLD) / OUT);
          if (ms < IN + HOLD + OUT) {
            wipeRaf = window.requestAnimationFrame(step);
          } else {
            svg.classList.remove("on");
            done();
          }
        };
        wipeRaf = window.requestAnimationFrame(step);
      };
      const go = (target: HTMLElement, hash: string) => {
        busy = true;
        const heads = Array.prototype.slice.call(
          target.querySelectorAll(".sp,.rv")
        ) as HTMLElement[];
        card.textContent = NAMES[target.id] || target.id;
        wipe(
          () => card.classList.add("on"),
          () => {
            timers.push(
              window.setTimeout(() => {
                wipe(
                  () => {
                    heads.forEach((e) => e.classList.remove("in"));
                    const h =
                      (document.querySelector("header") as HTMLElement | null)
                        ?.offsetHeight || 0;
                    window.scrollTo({
                      top:
                        hash === "#top"
                          ? 0
                          : target.getBoundingClientRect().top +
                            window.scrollY -
                            h,
                      behavior: "instant" as ScrollBehavior,
                    });
                    card.classList.remove("on");
                    try {
                      history.replaceState(null, "", hash);
                    } catch {
                      // ignore
                    }
                    target.setAttribute("tabindex", "-1");
                    target.style.outline = "none";
                    target.focus({ preventScroll: true });
                  },
                  () => {
                    heads.forEach((e) => e.classList.add("in"));
                    busy = false;
                  }
                );
              }, READ)
            );
          }
        );
      };
      const onAnchorClick = (e: MouseEvent) => {
        const a = (e.target as HTMLElement | null)?.closest('a[href^="#"]');
        if (!a || e.button || e.metaKey || e.ctrlKey || e.shiftKey) return;
        if (rm) return;
        const h = a.getAttribute("href");
        const t = h && h.length > 1 ? document.getElementById(h.slice(1)) : null;
        if (!t || !h) return;
        e.preventDefault();
        if (!busy) go(t, h);
      };
      document.addEventListener("click", onAnchorClick);
      cleanups.push(() => {
        document.removeEventListener("click", onAnchorClick);
        if (wipeRaf) window.cancelAnimationFrame(wipeRaf);
        svg.classList.remove("on");
        card.classList.remove("on");
      });
    }

    // 13. Journey years: bubble + droplet trail on pointerenter/pointerdown
    const burstEls: Array<{
      el: HTMLElement;
      enter: () => void;
      down: () => void;
    }> = [];
    const createdBursts: HTMLElement[] = [];

    function mkBurst(css: string) {
      const d = document.createElement("i");
      d.style.cssText =
        "position:fixed;left:0;top:0;pointer-events:none;z-index:45;border-radius:50%;will-change:transform,opacity;" +
        css;
      document.body.appendChild(d);
      createdBursts.push(d);
      return d;
    }

    function life(
      d: HTMLElement,
      kf: Keyframe[],
      o: KeyframeAnimationOptions
    ) {
      const a = d.animate(kf, o);
      a.onfinish = () => d.remove();
    }

    function burst(el: HTMLElement & { _bt?: number }) {
      if (rm || !el.animate) return;
      const now = Date.now();
      if (el._bt && now - el._bt < 1100) return;
      el._bt = now;
      const r = el.getBoundingClientRect();
      const dir = Math.random() < 0.5 ? -1 : 1;
      const x = r.left + r.width * (0.2 + Math.random() * 0.6);
      const y = dir < 0 ? r.top + r.height * 0.12 : r.bottom - r.height * 0.12;
      const dist = 150 + Math.random() * 110;
      const dx = (Math.random() - 0.5) * 50;
      const dur = 1500;
      const c = document.documentElement.classList.contains("liq")
        ? "10,111,176"
        : "70,200,255";

      const ringEl = mkBurst(
        `width:20px;height:20px;margin:-10px 0 0 -10px;border:1.5px solid rgba(${c},.75)`
      );
      life(
        ringEl,
        [
          { transform: `translate(${x}px,${y}px) scale(.4)`, opacity: 0 },
          {
            transform: `translate(${x + dx * 0.2}px,${y + dir * dist * 0.25}px) scale(1)`,
            opacity: 1,
            offset: 0.2,
          },
          {
            transform: `translate(${x + dx}px,${y + dir * dist}px) scale(1.15)`,
            opacity: 0,
          },
        ],
        { duration: dur, easing: "cubic-bezier(.2,.7,.3,1)", fill: "forwards" }
      );

      for (let i = 0; i < 7; i++) {
        const p = ((i + 1) / 8) * 0.88;
        const sz = Math.max(2, 6 - i * 0.6);
        const dxp = x + dx * p;
        const dyp = y + dir * dist * p;
        const dot = mkBurst(
          `width:${sz}px;height:${sz}px;margin:${-sz / 2}px 0 0 ${-sz / 2}px;background:rgba(${c},.7)`
        );
        life(
          dot,
          [
            {
              transform: `translate(${dxp}px,${dyp}px) scale(.3)`,
              opacity: 0,
            },
            {
              transform: `translate(${dxp}px,${dyp}px) scale(1)`,
              opacity: 0.85,
              offset: 0.25,
            },
            {
              transform: `translate(${dxp}px,${dyp + dir * 14}px) scale(.6)`,
              opacity: 0,
            },
          ],
          {
            duration: 800,
            delay: 90 + p * dur * 0.55,
            easing: "ease-out",
            fill: "both",
          }
        );
      }
    }

    $("#journey .zn").forEach((n) => {
      const enter = () => burst(n);
      const down = () => burst(n);
      n.addEventListener("pointerenter", enter);
      n.addEventListener("pointerdown", down);
      burstEls.push({ el: n, enter, down });
    });

    cleanups.push(() => {
      burstEls.forEach(({ el, enter, down }) => {
        el.removeEventListener("pointerenter", enter);
        el.removeEventListener("pointerdown", down);
      });
      createdBursts.forEach((d) => d.remove());
    });

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      rafIds.forEach((id) => window.cancelAnimationFrame(id));
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return null;
}
