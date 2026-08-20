// Copyright (c) 2023-2026 Roman — romandev.it — RomanDev Attribution License 1.0
import { $, el, safeUrl, isSameSite, assetPath, clean, slug, observeReveal, stampYear } from "./util.js";
import { STACK, PROJECTS, SOCIALS, SITE } from "./config.js";
import { icon, mountIcons } from "./icons.js";

function stackRow(item) {
  const row = document.createElement("li");
  row.className = "srow";

  const holder = document.createElement("span");
  holder.className = "srow__ic";
  const logo = assetPath("img/logos", item.logo);
  if (logo) {
    holder.classList.add("srow__ic--logo");
    holder.appendChild(el("img", { src: logo, alt: "", width: "18", height: "18", loading: "lazy", decoding: "async" }));
  } else {
    const glyph = icon(item.icon, 18);
    if (glyph) holder.appendChild(glyph);
  }

  row.appendChild(holder);
  row.appendChild(el("span", { class: "srow__name", text: clean(item.name, 40) }));
  row.appendChild(el("span", { class: "srow__meta", text: clean(item.meta || "", 20) }));
  return row;
}

export function renderStack() {
  const root = $("#stackRoot");
  if (!root) return;

  const grid = el("div", { class: "stack" });

  STACK.forEach((layer, i) => {
    const idxRow = el("div", { class: "scol__idxRow" }, [
      el("span", { class: "scol__idx", text: clean(layer.index, 4) })
    ]);
    const layerIcon = icon(layer.icon, 16);
    if (layerIcon) idxRow.appendChild(el("span", { class: "scol__icon" }, [layerIcon]));

    const head = el("header", { class: "scol__head" }, [
      idxRow,
      el("h3", { class: "scol__title", text: clean(layer.title, 60) }),
      el("p", { class: "scol__note", text: clean(layer.note, 140) })
    ]);

    const list = el("ul", { class: "slist" });
    layer.items.forEach((item) => list.appendChild(stackRow(item)));

    grid.appendChild(el("section", {
      class: "scol",
      id: `layer-${slug(layer.id)}`,
      "data-reveal": "",
      dataset: { d: i * 110 }
    }, [head, list]));
  });

  root.appendChild(grid);
}

export function renderStrip() {
  const rows = [$("#stripA"), $("#stripB")];
  const items = [];
  STACK.forEach((layer) => layer.items.forEach((item) => items.push(item)));
  const half = Math.ceil(items.length / 2);
  const sets = [items.slice(0, half).concat(items.slice(half)), items.slice(half).concat(items.slice(0, half))];

  rows.forEach((row, r) => {
    if (!row) return;
    const build = () => {
      const group = el("div", { class: "strip__group" });
      sets[r].forEach((item) => {
        const cell = el("span", { class: "strip__item hoverable" });
        const glyph = icon(item.icon, 16);
        if (glyph) cell.appendChild(glyph);
        cell.appendChild(el("span", { text: clean(item.name, 30) }));
        group.appendChild(cell);
        group.appendChild(el("span", { class: "strip__dot" }));
      });
      return group;
    };
    row.appendChild(build());
    row.appendChild(build());
  });
}

function links(project, cls) {
  const wrap = el("div", { class: cls });
  const repo = safeUrl(project.repo);
  const live = safeUrl(project.live);
  const title = clean(project.title, 60);

  if (repo) {
    const a = el("a", { class: "card__link hoverable", href: repo, target: "_blank", rel: "noopener noreferrer external", "aria-label": `Codice di ${title} su GitHub` });
    const glyph = icon("github", 16);
    if (glyph) a.appendChild(glyph);
    a.appendChild(el("span", { text: "Codice" }));
    wrap.appendChild(a);
  }

  // Compared against the site's own declared origin (config.js), not the current
  // window's — so the joke fires the same whether this loads on romandev.it, a
  // preview deploy, or a local server.
  const isSelf = isSameSite(live, SITE.origin);

  if (isSelf) {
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

function card(project, i) {
  const shot = el("div", { class: "card__shot" });
  const img = assetPath("img/projects", project.image);
  if (img) {
    shot.appendChild(el("img", {
      src: img,
      alt: clean(project.alt || project.title, 120),
      loading: "lazy",
      decoding: "async",
      width: "640",
      height: "400"
    }));
  }
  if (project.badge) shot.appendChild(el("span", { class: "card__badge", text: clean(project.badge, 20) }));

  const tags = el("ul", { class: "card__tags" });
  (project.tags || []).slice(0, 6).forEach((tag) => tags.appendChild(el("li", { class: "card__tag", text: clean(tag, 24) })));

  const body = el("div", { class: "card__body" }, [
    el("div", { class: "card__row" }, [
      el("h3", { class: "card__title", text: clean(project.title, 70) }),
      el("span", { class: "card__year", text: clean(project.year, 10) })
    ]),
    el("p", { class: "card__text", text: clean(project.text, 300) }),
    tags,
    links(project, "card__links")
  ]);

  return el("article", {
    class: "card",
    "data-reveal": "",
    dataset: { tags: (project.tags || []).map((t) => slug(t)).join(" "), d: (i % 3) * 90 }
  }, [shot, body]);
}

export function renderWork() {
  const root = $("#workRoot");
  const filters = $("#workFilters");
  const empty = $("#workEmpty");
  if (!root) return;

  const frag = document.createDocumentFragment();
  PROJECTS.forEach((project, i) => frag.appendChild(card(project, i)));
  root.appendChild(frag);

  if (!filters) return;

  const tags = ["tutti"];
  PROJECTS.forEach((p) => (p.tags || []).forEach((t) => {
    const s = slug(t);
    if (s && !tags.includes(s)) tags.push(s);
  }));

  tags.slice(0, 14).forEach((tag, i) => {
    filters.appendChild(el("button", {
      class: "filter",
      type: "button",
      "aria-pressed": String(i === 0),
      dataset: { tag },
      text: tag
    }));
  });

  filters.addEventListener("click", (event) => {
    const btn = event.target.closest(".filter");
    if (!btn) return;
    const tag = btn.dataset.tag;
    filters.querySelectorAll(".filter").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
    let visible = 0;
    root.querySelectorAll(".card").forEach((node) => {
      const match = tag === "tutti" || (node.dataset.tags || "").split(" ").includes(tag);
      node.hidden = !match;
      if (match) visible += 1;
    });
    if (empty) empty.hidden = visible !== 0;
  });
}

function socialGlyph(social, size) {
  const logo = assetPath("img/logos", social.logo);
  if (logo) return el("img", { class: "soc__logo", src: logo, alt: "", width: String(size), height: String(size), loading: "lazy", decoding: "async" });
  return icon(social.icon, size);
}

export function renderSocials() {
  const talk = $("#talkSocial");
  const foot = $("#footSocial");

  SOCIALS.forEach((social) => {
    const url = safeUrl(social.url);
    if (!url) return;
    const name = clean(social.name, 24);

    if (talk) {
      const a = el("a", { class: "hoverable", href: url, target: "_blank", rel: "noopener noreferrer external" });
      const glyph = socialGlyph(social, 15);
      if (glyph) a.appendChild(glyph);
      a.appendChild(el("span", { text: name.toLowerCase() }));
      talk.appendChild(el("li", {}, [a]));
    }

    if (foot) {
      const a = el("a", { class: "soc hoverable", href: url, target: "_blank", rel: "noopener noreferrer external", "aria-label": name });
      const glyph = socialGlyph(social, 18);
      if (glyph) a.appendChild(glyph);
      foot.appendChild(el("li", {}, [a]));
    }
  });
}

export function renderAll() {
  mountIcons();
  renderStack();
  renderStrip();
  renderWork();
  renderSocials();
  stampYear();
  observeReveal();
}
