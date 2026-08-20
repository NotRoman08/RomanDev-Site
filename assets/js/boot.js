// Copyright (c) 2023-2026 Roman — romandev.it — RomanDev Attribution License 1.0
import { $, reducedMotion } from "./util.js";

const PROFILES = {
  "slow-2g": { ms: 6000, label: "rete molto lenta" },
  "2g": { ms: 4800, label: "rete lenta" },
  "3g": { ms: 3200, label: "rete media" },
  "4g": { ms: 1750, label: "rete veloce" }
};

const STAGES = [
  { at: 0, text: "sveglio i server" },
  { at: 28, text: "carico gli asset" },
  { at: 58, text: "monto le sezioni" },
  { at: 84, text: "ultimi ritocchi" },
  { at: 99, text: "pronto" }
];

function profile() {
  const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  if (!conn) return { ms: 2400, label: "rete stimata" };
  if (conn.saveData) return { ms: 900, label: "risparmio dati" };
  const base = PROFILES[conn.effectiveType] || PROFILES["4g"];
  const down = typeof conn.downlink === "number" ? conn.downlink : 0;
  const rtt = typeof conn.rtt === "number" ? conn.rtt : 0;
  let ms = base.ms;
  if (down > 12) ms *= 0.7;
  else if (down > 0 && down < 2) ms *= 1.4;
  if (rtt > 400) ms *= 1.22;
  return { ms: Math.round(Math.min(7000, Math.max(900, ms))), label: base.label };
}

export function runBoot() {
  const boot = $("#boot");
  if (!boot) return Promise.resolve();

  const fill = $("#bootFill");
  const pct = $("#bootPct");
  const net = $("#bootNet");
  const stage = $("#bootStage");
  const aria = $("#bootAria");

  const { ms, label } = profile();
  if (net) net.textContent = label;

  document.body.dataset.lock = "1";

  return new Promise((resolve) => {
    const start = performance.now();
    let loaded = document.readyState === "complete";
    let raf = 0;

    const set = (value) => {
      const v = Math.min(100, Math.max(0, value));
      if (fill) fill.style.setProperty("--p", `${v}%`);
      if (pct) pct.textContent = `${Math.round(v)}%`;
      if (aria) aria.setAttribute("aria-valuenow", String(Math.round(v)));
      if (stage) {
        const match = STAGES.filter((s) => v >= s.at).pop();
        if (match && stage.textContent !== match.text) stage.textContent = match.text;
      }
    };

    const finish = () => {
      cancelAnimationFrame(raf);
      set(100);
      window.setTimeout(() => {
        boot.dataset.state = "done";
        delete document.body.dataset.lock;
        document.documentElement.dataset.ready = "1";
        window.setTimeout(() => {
          boot.remove();
          resolve();
        }, 820);
      }, 280);
    };

    const tick = (now) => {
      const t = Math.min(1, (now - start) / ms);
      const eased = 1 - Math.pow(1 - t, 2.4);
      set(Math.min(loaded ? 100 : 93, eased * 100));
      if (t >= 1 && loaded) {
        finish();
        return;
      }
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("load", () => { loaded = true; }, { once: true });
    window.setTimeout(() => { loaded = true; }, ms + 3000);

    if (reducedMotion()) {
      window.setTimeout(finish, 400);
      return;
    }

    raf = requestAnimationFrame(tick);
  });
}
