// Copyright (c) 2023-2026 Roman — romandev.it — RomanDev Attribution License 1.0
import { $, $$, rafThrottle } from "./util.js";

export function initNav() {
  const links = $$("[data-nav-link]");
  const toggle = $("#navToggle");
  const panel = $("#navPanel");
  const line = $("#topline");
  const root = document.documentElement;

  const closeMenu = () => {
    if (!toggle || !panel) return;
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Apri il menu");
    delete panel.dataset.open;
    delete root.dataset.menu;
    delete document.body.dataset.lock;
  };

  const openMenu = () => {
    if (!toggle || !panel) return;
    toggle.setAttribute("aria-expanded", "true");
    toggle.setAttribute("aria-label", "Chiudi il menu");
    panel.dataset.open = "1";
    root.dataset.menu = "1";
    document.body.dataset.lock = "1";
  };

  if (toggle && panel) {
    toggle.addEventListener("click", () => {
      if (panel.dataset.open === "1") closeMenu();
      else openMenu();
    });
    panel.addEventListener("click", (event) => {
      if (event.target.closest("a")) closeMenu();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });
  }

  let last = window.scrollY;

  const onScroll = rafThrottle(() => {
    const y = window.scrollY;
    const max = root.scrollHeight - window.innerHeight;
    const p = max > 24 ? Math.min(1, Math.max(0, y / max)) : 0;
    if (line) line.style.setProperty("--p", p.toFixed(4));

    if (y < 24) root.dataset.nav = "top";
    else if (root.dataset.menu === "1") root.dataset.nav = "float";
    else if (y > last + 10 && y > 420) root.dataset.nav = "hidden";
    else if (y < last - 10) root.dataset.nav = "float";
    else if (root.dataset.nav !== "hidden") root.dataset.nav = "float";

    last = y;
  });

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  onScroll();

  const targets = links
    .map((link) => ({ link, node: document.querySelector(link.getAttribute("href")) }))
    .filter((pair) => pair.node);

  if (!("IntersectionObserver" in window) || !targets.length) return;

  const spy = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const id = `#${entry.target.id}`;
      links.forEach((link) => link.classList.toggle("is-active", link.getAttribute("href") === id));
    }
  }, { rootMargin: "-42% 0px -52% 0px", threshold: 0 });

  targets.forEach((pair) => spy.observe(pair.node));
}
