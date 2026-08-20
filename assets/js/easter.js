// Copyright (c) 2023-2026 Roman — romandev.it — RomanDev Attribution License 1.0
// A couple of small, private easter eggs. Not linked from anywhere, not documented
// on the site itself — found only by whoever goes looking.
import { el, reducedMotion } from "./util.js";
import { icon } from "./icons.js";

const KONAMI = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
const CONFETTI_COLORS = ["#63c08c", "#8b6cff", "#ff5fa2", "#4ee0ff", "#f2f3f5"];

function emojiGlyph(char) {
  return el("span", { class: "joke__glyph", "aria-hidden": "true", text: char });
}

function iconGlyph(name, size = 46) {
  const wrap = el("span", { class: "joke__glyph joke__glyph--icon", "aria-hidden": "true" });
  const svg = icon(name, size);
  if (svg) wrap.appendChild(svg);
  return wrap;
}

function toast(lines, glyphNode, duration = 4200) {
  const card = el("div", { class: "joke__card" }, [
    glyphNode,
    ...lines.map((line) => el("p", { class: "joke__line", text: line }))
  ]);
  const overlay = el("div", { class: "joke", role: "status", "aria-live": "polite" }, [card]);
  document.body.appendChild(overlay);

  requestAnimationFrame(() => { overlay.dataset.open = "1"; });

  let closed = false;
  const close = () => {
    if (closed) return;
    closed = true;
    delete overlay.dataset.open;
    window.setTimeout(() => overlay.remove(), 500);
  };

  overlay.addEventListener("click", close);
  window.setTimeout(close, duration);
}

function confettiBurst() {
  if (reducedMotion()) return;
  for (let i = 0; i < 26; i += 1) {
    const angle = Math.random() * Math.PI * 2;
    const dist = 110 + Math.random() * 230;
    const piece = el("span", { class: "confetti" });
    piece.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
    piece.style.setProperty("--dy", `${Math.sin(angle) * dist - 90}px`);
    piece.style.setProperty("--rot", `${(Math.random() * 720 - 360).toFixed(0)}deg`);
    piece.style.background = CONFETTI_COLORS[i % CONFETTI_COLORS.length];
    document.body.appendChild(piece);
    piece.addEventListener("animationend", () => piece.remove());
  }
}

function initSelfLinkJoke() {
  document.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-joke='self']");
    if (!trigger) return;
    toast([
      "Bro, dove vuoi andare?",
      "Sei già sul sito."
    ], iconGlyph("laugh"));
  });
}

function initKonami() {
  let pos = 0;
  window.addEventListener("keydown", (event) => {
    const expected = KONAMI[pos];
    const match = event.key === expected || event.key.toLowerCase() === expected;
    pos = match ? pos + 1 : (event.key === KONAMI[0] ? 1 : 0);
    if (pos !== KONAMI.length) return;
    pos = 0;
    confettiBurst();
    toast(["Hai trovato l'easter egg.", "Non lo dire a nessuno. 🤫"], emojiGlyph("🎉"), 5200);
  });
}

function initConsoleGreeting() {
  const big = "color:#f2f3f5;font-family:monospace;font-size:15px;font-weight:bold;";
  const small = "color:#63c08c;font-family:monospace;font-size:12px;";
  console.log("%c👋 ciao, curioso.", big);
  console.log("%cse sei arrivato fin qui, prova la Konami code su questa pagina.", small);
}

export function initEasterEggs() {
  initSelfLinkJoke();
  initKonami();
  initConsoleGreeting();
}
