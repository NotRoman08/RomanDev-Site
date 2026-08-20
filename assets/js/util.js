// Copyright (c) 2023-2026 Roman — romandev.it — RomanDev Attribution License 1.0
const SAFE_PROTOCOLS = new Set(["https:", "mailto:", "tel:"]);
const ASSET_PATTERN = /^[a-z0-9][a-z0-9._-]{0,60}\.(svg|png|webp|jpg|jpeg|avif)$/i;

export const $ = (sel, scope = document) => scope.querySelector(sel);
export const $$ = (sel, scope = document) => Array.from(scope.querySelectorAll(sel));

export function el(tag, props = {}, children = []) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (value === null || value === undefined || value === "") continue;
    if (key === "class") node.className = String(value);
    else if (key === "text") node.textContent = String(value);
    else if (key === "dataset") for (const [d, v] of Object.entries(value)) node.dataset[d] = String(v);
    else node.setAttribute(key, String(value));
  }
  for (const child of [].concat(children)) {
    if (child) node.appendChild(child);
  }
  return node;
}

export function safeUrl(raw) {
  if (typeof raw !== "string" || raw.trim() === "") return "";
  try {
    const url = new URL(raw, window.location.origin);
    if (!SAFE_PROTOCOLS.has(url.protocol)) return "";
    return url.href;
  } catch {
    return "";
  }
}

// True when `rawUrl` (already run through safeUrl) points at the same site as
// `origin` — "www." on either side is ignored, so romandev.it and
// www.romandev.it still count as one and the same.
export function isSameSite(rawUrl, origin) {
  if (!rawUrl) return false;
  try {
    const bare = (url) => url.hostname.replace(/^www\./, "");
    return bare(new URL(rawUrl)) === bare(new URL(origin));
  } catch {
    return false;
  }
}

export function assetPath(dir, file) {
  if (typeof file !== "string" || !ASSET_PATTERN.test(file)) return "";
  return `/assets/${dir}/${file}`;
}

export function clean(value, max = 300) {
  return String(value ?? "")
    .replace(/[\u0000-\u001f\u007f\u200b-\u200f\u2028\u2029]/g, "")
    .trim()
    .slice(0, max);
}

export function slug(value) {
  return clean(value, 40)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));

export function readStore(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function writeStore(key, value) {
  try {
    window.localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}

export function onIdle(fn) {
  if ("requestIdleCallback" in window) window.requestIdleCallback(fn, { timeout: 1400 });
  else setTimeout(fn, 240);
}

export const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function rafThrottle(fn) {
  let ticking = false;
  return (...args) => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      fn(...args);
    });
  };
}

export function stampYear(root = document) {
  const year = String(new Date().getFullYear());
  const main = root.querySelector("#year");
  if (main) main.textContent = year;
  root.querySelectorAll(".js-year").forEach((node) => { node.textContent = year; });
}

export function observeReveal(root = document) {
  const targets = $$("[data-reveal]", root);
  if (!targets.length) return;
  targets.forEach((node) => {
    if (node.dataset.d) node.style.setProperty("--d", `${Number(node.dataset.d) || 0}ms`);
  });
  if (reducedMotion() || !("IntersectionObserver" in window)) {
    targets.forEach((node) => node.classList.add("is-in"));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("is-in");
      io.unobserve(entry.target);
    }
  }, { rootMargin: "0px 0px -10% 0px", threshold: 0.1 });
  targets.forEach((node) => io.observe(node));
}
