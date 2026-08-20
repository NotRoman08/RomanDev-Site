// Copyright (c) 2023-2026 Roman — romandev.it — RomanDev Attribution License 1.0
import { $, reducedMotion } from "./util.js";

const RIBBONS = [
  { a: 30, f: 0.0040, s: 0.00040, y: 0.32, o: 0.22, w: 1.1 },
  { a: 44, f: 0.0029, s: 0.00030, y: 0.48, o: 0.16, w: 1 },
  { a: 26, f: 0.0053, s: 0.00052, y: 0.64, o: 0.12, w: 0.9 },
  { a: 56, f: 0.0021, s: 0.00023, y: 0.79, o: 0.09, w: 0.8 }
];

export function initScene() {
  const canvas = $("#scene");
  if (!canvas || reducedMotion()) return;

  const ctx = canvas.getContext("2d", { alpha: true });
  if (!ctx) return;

  let w = 0;
  let h = 0;
  let raf = 0;
  let t = 0;
  let mx = 0.5;
  let my = 0.5;
  let cx = 0.5;
  let cy = 0.5;
  let running = true;

  const dots = Array.from({ length: 46 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: Math.random() * 1.4 + 0.4,
    v: Math.random() * 0.00016 + 0.00004
  }));

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  const frame = (now) => {
    if (!running) return;
    t = now;
    cx += (mx - cx) * 0.04;
    cy += (my - cy) * 0.04;

    ctx.clearRect(0, 0, w, h);

    for (const r of RIBBONS) {
      const base = h * r.y + (cy - 0.5) * 40;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 8) {
        const y = base
          + Math.sin(x * r.f + t * r.s) * r.a
          + Math.sin(x * r.f * 0.5 + t * r.s * 1.7) * r.a * 0.4
          + (cx - 0.5) * 26;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      const grad = ctx.createLinearGradient(0, 0, w, 0);
      grad.addColorStop(0, "rgba(255, 255, 255, 0)");
      grad.addColorStop(0.5, `rgba(255, 255, 255, ${r.o})`);
      grad.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.strokeStyle = grad;
      ctx.lineWidth = r.w;
      ctx.stroke();
    }

    for (const d of dots) {
      d.y -= d.v;
      if (d.y < -0.02) {
        d.y = 1.02;
        d.x = Math.random();
      }
      ctx.fillStyle = `rgba(255, 255, 255, ${0.06 + d.r * 0.08})`;
      ctx.beginPath();
      ctx.arc(d.x * w, d.y * h, d.r, 0, Math.PI * 2);
      ctx.fill();
    }

    raf = requestAnimationFrame(frame);
  };

  resize();
  window.addEventListener("resize", resize, { passive: true });

  window.addEventListener("pointermove", (event) => {
    mx = event.clientX / window.innerWidth;
    my = event.clientY / window.innerHeight;
  }, { passive: true });

  document.addEventListener("visibilitychange", () => {
    running = !document.hidden;
    if (running) raf = requestAnimationFrame(frame);
    else cancelAnimationFrame(raf);
  });

  raf = requestAnimationFrame(frame);
}
