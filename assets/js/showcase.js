// Copyright (c) 2023-2026 Roman — romandev.it — RomanDev Attribution License 1.0
import { $, el, clean, safeUrl, isSameSite, assetPath, clamp, rafThrottle, reducedMotion } from "./util.js";
import { PROJECTS, SITE } from "./config.js";
import { icon } from "./icons.js";

function panelLinks(project) {
  const wrap = el("div", { class: "panel__links" });
  const repo = safeUrl(project.repo);
  const live = safeUrl(project.live);
  const title = clean(project.title, 60);

  if (repo) {
    const a = el("a", { class: "card__link hoverable", href: repo, target: "_blank", rel: "noopener noreferrer external", "aria-label": `Codice di ${title}` });
    const glyph = icon("github", 16);
    if (glyph) a.appendChild(glyph);
    a.appendChild(el("span", { text: "Codice" }));
    wrap.appendChild(a);
  }

  if (live && isSameSite(live, SITE.origin)) {
    // Self-referential live link (a project's site IS this site): a button, not a
    // real navigation — clicking it is handled in easter.js.
    const b = el("button", { class: "card__link hoverable", type: "button", dataset: { joke: "self" }, "aria-label": `Apri ${title}` });
    const glyph = icon("external", 16);
    if (glyph) b.appendChild(glyph);
    b.appendChild(el("span", { text: "Live" }));
    wrap.appendChild(b);
  } else if (live) {
    const a = el("a", { class: "card__link hoverable", href: live, target: "_blank", rel: "noopener noreferrer external", "aria-label": `Apri ${title}` });
    const glyph = icon("external", 16);
    if (glyph) a.appendChild(glyph);
    a.appendChild(el("span", { text: "Live" }));
    wrap.appendChild(a);
  }

  if (!repo && !live) {
    const lock = el("span", { class: "card__lock" });
    const glyph = icon("shield", 16);
    if (glyph) lock.appendChild(glyph);
    lock.appendChild(el("span", { text: "Codice privato" }));
    wrap.appendChild(lock);
  }

  return wrap;
}

function buildPanel(project, i, total) {
  const index = el("p", { class: "panel__index" }, [
    el("b", { text: String(i + 1).padStart(2, "0") }),
    el("span", { text: `/ ${String(total).padStart(2, "0")}` }),
    project.badge ? el("span", { class: "panel__badge", text: clean(project.badge, 20) }) : null
  ]);

  const metrics = el("dl", { class: "panel__metrics" });
  (project.metrics || []).slice(0, 3).forEach((m) => {
    metrics.appendChild(el("div", {}, [
      el("dt", { text: clean(m.k, 30) }),
      el("dd", { text: clean(m.v, 14) })
    ]));
  });

  const tags = el("ul", { class: "panel__tags" });
  (project.tags || []).slice(0, 5).forEach((t) => tags.appendChild(el("li", { class: "card__tag", text: clean(t, 24) })));

  const left = el("div", { class: "panel__left" }, [
    index,
    el("h3", { class: "panel__title", text: clean(project.title, 70) }),
    project.lead ? el("p", { class: "panel__lead", text: clean(project.lead, 120) }) : null,
    el("p", { class: "panel__text", text: clean(project.text, 400) }),
    (project.metrics || []).length ? metrics : null,
    tags,
    panelLinks(project)
  ]);

  const bar = el("div", { class: "panel__bar" }, [
    el("i", {}), el("i", {}), el("i", {}),
    el("span", { text: `${clean(project.title, 40).toLowerCase().replace(/\s+/g, "-")}.app` })
  ]);

  const frame = el("div", { class: "panel__frame" }, [bar]);
  const img = assetPath("img/projects", project.image);
  if (img) {
    frame.appendChild(el("img", {
      src: img,
      alt: clean(project.alt || project.title, 120),
      loading: "lazy",
      decoding: "async",
      width: "960",
      height: "660"
    }));
  }

  const right = el("div", { class: "panel__right" }, [frame]);

  const panel = el("article", { class: "panel", dataset: { i } }, [
    el("span", { class: "panel__aura", "aria-hidden": "true" }),
    left,
    right
  ]);

  panel.style.zIndex = String(i + 1);
  return panel;
}

export function initShowcase() {
  const section = $("#featured");
  const track = $("#showTrack");
  const host = $("#showPanels");
  const rail = $("#showRail");
  if (!section || !track || !host) return;

  const featured = PROJECTS.filter((p) => p.featured).slice(0, 3);
  if (!featured.length) return;

  const total = featured.length;
  section.dataset.count = String(total);
  track.style.height = `${total * 110 + 20}vh`;

  const panels = featured.map((project, i) => {
    const node = buildPanel(project, i, total);
    host.appendChild(node);
    return node;
  });

  const bars = [];
  if (rail) {
    featured.forEach((_, i) => {
      const li = el("li", { dataset: { i } });
      rail.appendChild(li);
      bars.push(li);
    });
  }

  const desktop = () => window.matchMedia("(min-width: 1025px)").matches && !reducedMotion();

  const rest = () => {
    panels.forEach((panel) => {
      panel.style.setProperty("--y", "0%");
      panel.style.setProperty("--s", "1");
      const left = panel.querySelector(".panel__left");
      const right = panel.querySelector(".panel__right");
      if (left) left.style.setProperty("--o", "1");
      if (right) right.style.setProperty("--o", "1");
      if (left) left.style.setProperty("--dx", "0");
      if (right) right.style.setProperty("--dx", "0");
    });
    bars.forEach((bar) => bar.style.setProperty("--f", "100%"));
  };

  const update = rafThrottle(() => {
    if (!desktop()) {
      rest();
      return;
    }

    const rect = track.getBoundingClientRect();
    const span = track.offsetHeight - window.innerHeight;
    const p = clamp(span > 0 ? -rect.top / span : 0, 0, 1);
    const window0 = 1 / total;

    const t = panels.map((_, i) => {
      if (i === 0) return 1;
      const start = (i - 0.5) * window0;
      return clamp((p - start) / window0, 0, 1);
    });

    panels.forEach((panel, i) => {
      const own = t[i];
      const nextT = i + 1 < total ? t[i + 1] : 0;
      panel.style.setProperty("--y", `${(1 - own) * 108}%`);
      panel.style.setProperty("--s", String(1 - nextT * 0.05));

      const left = panel.querySelector(".panel__left");
      const right = panel.querySelector(".panel__right");
      const inner = clamp((own - 0.35) / 0.5, 0, 1);
      if (left) {
        left.style.setProperty("--o", String(inner));
        left.style.setProperty("--dx", String(1 - inner));
      }
      if (right) {
        right.style.setProperty("--o", String(inner));
        right.style.setProperty("--dx", String(1 - inner));
      }

      if (bars[i]) bars[i].style.setProperty("--f", `${own * 100}%`);
    });
  });

  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update, { passive: true });
  update();
}
