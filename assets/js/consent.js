// Copyright (c) 2023-2026 Roman — romandev.it — RomanDev Attribution License 1.0
import { $, el, readStore, writeStore } from "./util.js";
import { CONSENT } from "./config.js";

export function readConsent() {
  const raw = readStore(CONSENT.key);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return null;
    const age = Date.now() - Number(parsed.at || 0);
    if (age > CONSENT.months * 30 * 24 * 3600 * 1000) return null;
    return parsed;
  } catch {
    return null;
  }
}

function apply(state) {
  document.documentElement.dataset.consent = state.stats ? "full" : "basic";
}

export function initConsent() {
  const root = $("#consent");
  if (!root) return;

  const groupsBox = $("#consentGroups");
  const btnAll = $("#consentAll");
  const btnNone = $("#consentNone");
  const btnClose = $("#consentClose");
  const opener = $("#consentOpen");

  const state = { preferences: true, stats: false };
  const saved = readConsent();
  if (saved) {
    state.preferences = saved.preferences === true;
    state.stats = saved.stats === true;
    apply(state);
  }

  // Every toggle here saves immediately — no separate "save" step, no hidden
  // "customize" panel to open first. Fewer states, smaller card.
  const save = (value, { andClose = false } = {}) => {
    writeStore(CONSENT.key, JSON.stringify({ ...value, at: Date.now(), v: 1 }));
    apply(value);
    document.dispatchEvent(new CustomEvent("romandev:consent", { detail: value }));
    if (andClose) close();
  };

  CONSENT.groups.forEach((group) => {
    const sw = el("button", {
      class: "switch",
      type: "button",
      role: "switch",
      "aria-checked": String(group.locked ? true : state[group.id] === true),
      "aria-label": `Attiva ${group.name}`,
      dataset: { group: group.id }
    }, [el("span", {})]);

    if (group.locked) {
      sw.setAttribute("aria-disabled", "true");
    } else {
      sw.addEventListener("click", () => {
        const on = sw.getAttribute("aria-checked") === "true";
        sw.setAttribute("aria-checked", String(!on));
        state[group.id] = !on;
        save({ preferences: state.preferences, stats: state.stats });
      });
    }

    groupsBox.appendChild(el("div", { class: "cgroup" }, [
      el("span", { class: "cgroup__name", text: group.name }),
      sw
    ]));
  });

  const open = () => {
    root.hidden = false;
    window.requestAnimationFrame(() => { root.dataset.open = "1"; });
  };

  const close = () => {
    delete root.dataset.open;
    window.setTimeout(() => { root.hidden = true; }, 500);
  };

  if (btnAll) btnAll.addEventListener("click", () => save({ preferences: true, stats: true }, { andClose: true }));
  if (btnNone) btnNone.addEventListener("click", () => save({ preferences: false, stats: false }, { andClose: true }));
  if (btnClose) btnClose.addEventListener("click", close);

  if (opener) {
    opener.addEventListener("click", () => {
      groupsBox.querySelectorAll(".switch[data-group]").forEach((sw) => {
        sw.setAttribute("aria-checked", String(state[sw.dataset.group] === true));
      });
      open();
    });
  }

  if (!saved) window.setTimeout(open, 1400);
}
