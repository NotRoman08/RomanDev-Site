// Copyright (c) 2023-2026 Roman — romandev.it — RomanDev Attribution License 1.0
import { $$, onIdle, reducedMotion } from "./util.js";
import { runBoot } from "./boot.js";
import { initNav } from "./nav.js";
import { renderAll } from "./render.js";
import { initShowcase } from "./showcase.js";
import { initContact } from "./contact.js";
import { initScene } from "./scene.js";
import { initConsent } from "./consent.js";
import { mount3DIcons } from "./icons.js";
import { initEasterEggs } from "./easter.js";

function tiltAvatar() {
  if (reducedMotion() || window.matchMedia("(hover: none)").matches) return;
  const avatar = document.querySelector(".hero__avatar");
  if (!avatar) return;
  avatar.addEventListener("pointermove", (event) => {
    const rect = avatar.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    const rx = (0.5 - y) * 18;
    const ry = (x - 0.5) * 18;
    avatar.style.transform = `perspective(600px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
  });
  avatar.addEventListener("pointerleave", () => {
    avatar.style.transform = "";
  });
}

function tiltCards() {
  if (reducedMotion() || window.matchMedia("(hover: none)").matches) return;
  $$(".card").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(1000px) translateY(-6px) rotateY(${x * 4}deg) rotateX(${-y * 4}deg)`;
    });
    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
  });
}

function hardenLinks() {
  document.addEventListener("click", (event) => {
    const link = event.target.closest("a[target='_blank']");
    if (link) link.rel = "noopener noreferrer external";
  }, true);
}

function registerWorker() {
  if (!("serviceWorker" in navigator)) return;
  if (window.location.protocol !== "https:") return;
  navigator.serviceWorker.register("/sw.js", { scope: "/" }).catch(() => {});
}

function start() {
  renderAll();
  mount3DIcons();
  initNav();
  initShowcase();
  initContact();
  initConsent();
  initEasterEggs();
  hardenLinks();
  onIdle(() => {
    initScene();
    tiltAvatar();
    tiltCards();
    registerWorker();
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => {
    start();
    runBoot();
  }, { once: true });
} else {
  start();
  runBoot();
}
