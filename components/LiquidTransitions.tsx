"use client";

import { useEffect } from "react";

const VS = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";

const FS_LIGHT = [
  "precision highp float;uniform vec2 r;uniform float p,t;",
  "float h(vec2 v){return fract(sin(dot(v,vec2(127.1,311.7)))*43758.5453);}",
  "float n(vec2 v){vec2 i=floor(v),f=fract(v);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}",
  "float fbm(vec2 v){float s=0.,a=.55;for(int i=0;i<4;i++){s+=a*n(v);v*=2.1;a*=.5;}return s;}",
  "void main(){vec2 u=gl_FragCoord.xy/r;vec2 q=vec2(u.x*r.x/r.y,u.y);",
  "float k=fbm(q*4.+vec2(t*.04,-p*1.2+t*.06));",
  "float d=p*1.7-.38-(u.y+clamp((k-.52)*1.3,-.32,.32));",
  "float a=smoothstep(-.003,.003,d);",
  "vec3 col=vec3(.9333,.9608,1.);",
  "gl_FragColor=vec4(col*a,a);}",
].join("\n");

const FS_DARK = [
  "precision highp float;uniform vec2 r;uniform float p,t;",
  "float h(vec2 v){return fract(sin(dot(v,vec2(127.1,311.7)))*43758.5453);}",
  "float n(vec2 v){vec2 i=floor(v),f=fract(v);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}",
  "float fbm(vec2 v){float s=0.,a=.55;for(int i=0;i<4;i++){s+=a*n(v);v*=2.1;a*=.5;}return s;}",
  "void main(){vec2 u=gl_FragCoord.xy/r;vec2 q=vec2(u.x*r.x/r.y,u.y);",
  "float k=fbm(q*4.+vec2(t*.04,-p*1.2+t*.06));",
  "float d=p*1.7-.38-(u.y+clamp((k-.52)*1.3,-.32,.32));",
  "float a=smoothstep(-.003,.003,d);",
  "vec3 col=vec3(.0275,.0431,.0784);",
  "gl_FragColor=vec4(col*a,a);}",
].join("\n");

function mountLiquid(
  id: string,
  fs: string,
  isExit: boolean
): (() => void) | null {
  const cv = document.createElement("canvas");
  cv.id = id;
  cv.setAttribute("aria-hidden", "true");
  const gl = cv.getContext("webgl", { premultipliedAlpha: true });
  if (!gl) return null;

  const sh = (type: number, src: string) => {
    const s = gl.createShader(type);
    if (!s) return null;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return s;
  };

  const pr = gl.createProgram();
  const vShader = sh(gl.VERTEX_SHADER, VS);
  const fShader = sh(gl.FRAGMENT_SHADER, fs);
  if (!pr || !vShader || !fShader) return null;

  gl.attachShader(pr, vShader);
  gl.attachShader(pr, fShader);
  gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null;

  gl.useProgram(pr);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 3, -1, -1, 3]),
    gl.STATIC_DRAW
  );
  const loc = gl.getAttribLocation(pr, "p");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  const ur = gl.getUniformLocation(pr, "r");
  const up = gl.getUniformLocation(pr, "p");
  const ut = gl.getUniformLocation(pr, "t");

  document.body.appendChild(cv);
  if (!isExit) {
    document.documentElement.classList.add("liq");
  }

  const j = document.getElementById("journey");
  let sm = 0;
  let rafId = 0;

  const size = () => {
    const s = Math.min(1.5, window.devicePixelRatio || 1);
    cv.width = cv.clientWidth * s;
    cv.height = cv.clientHeight * s;
    gl.viewport(0, 0, cv.width, cv.height);
  };
  size();
  window.addEventListener("resize", size);

  const frame = (now: number) => {
    if (j) {
      const vh = cv.clientHeight;
      if (!isExit) {
        const top = j.getBoundingClientRect().top;
        const goal = Math.max(0, Math.min(1, (2 * vh - top) / vh));
        sm += (goal - sm) * 0.14;
        if (top <= vh) sm = 1;
        const on = sm > 0.002 && top > 0;
        cv.style.visibility = on ? "visible" : "hidden";
        if (on) {
          cv.style.clipPath = `inset(0 0 ${Math.max(0, vh - top)}px 0)`;
          gl.uniform2f(ur, cv.width, cv.height);
          gl.uniform1f(up, sm);
          gl.uniform1f(ut, now * 0.001 || 0);
          gl.drawArrays(gl.TRIANGLES, 0, 3);
        }
      } else {
        const bt = j.getBoundingClientRect().bottom;
        const goal = Math.max(0, Math.min(1, (vh - bt) / (vh * 0.6)));
        sm += (goal - sm) * 0.2;
        if (Math.abs(goal - sm) < 0.002) sm = goal;
        const on = sm > 0.002 && bt > 0;
        cv.style.visibility = on ? "visible" : "hidden";
        if (on) {
          cv.style.clipPath = `inset(0 0 ${Math.max(0, vh - bt)}px 0)`;
          gl.uniform2f(ur, cv.width, cv.height);
          gl.uniform1f(up, sm);
          gl.uniform1f(ut, now * 0.001 || 0);
          gl.drawArrays(gl.TRIANGLES, 0, 3);
        }
      }
    }
    rafId = window.requestAnimationFrame(frame);
  };

  rafId = window.requestAnimationFrame(frame);

  return () => {
    window.cancelAnimationFrame(rafId);
    window.removeEventListener("resize", size);
    if (!isExit) {
      document.documentElement.classList.remove("liq");
    }
    cv.remove();
  };
}

export function LiquidTransitions() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion:reduce)").matches) return;

    const cleanupEnter = mountLiquid("liq", FS_LIGHT, false);
    const cleanupExit = mountLiquid("liqx", FS_DARK, true);

    return () => {
      cleanupEnter?.();
      cleanupExit?.();
    };
  }, []);

  return null;
}
