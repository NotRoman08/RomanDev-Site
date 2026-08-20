// Copyright (c) 2023-2026 Roman — romandev.it — RomanDev Attribution License 1.0
import { $, observeReveal, stampYear } from "./util.js";
import { mountIcons } from "./icons.js";
import { initConsent, readConsent } from "./consent.js";

function renderConsentStatus() {
  const prefItem = $("#statusPreferences");
  const statsItem = $("#statusStats");
  if (!prefItem && !statsItem) return;

  const saved = readConsent();

  const paint = (item, on) => {
    if (!item) return;
    item.dataset.on = on ? "1" : "0";
    const state = item.querySelector("[data-state]");
    if (state) state.textContent = on ? "Attivo" : "Disattivo";
  };

  if (!saved) {
    paint(prefItem, false);
    paint(statsItem, false);
    return;
  }

  paint(prefItem, saved.preferences === true);
  paint(statsItem, saved.stats === true);
}

function boot() {
  mountIcons();
  observeReveal();
  initConsent();
  stampYear();
  renderConsentStatus();
  document.addEventListener("romandev:consent", renderConsentStatus);
  document.addEventListener("click", (event) => {
    const link = event.target.closest("a[target='_blank']");
    if (link) link.rel = "noopener noreferrer external";
  }, true);
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot, { once: true });
else boot();
