// Copyright (c) 2023-2026 Roman — romandev.it — RomanDev Attribution License 1.0
const NS = "http://www.w3.org/2000/svg";

export const ICONS = {
  home: { m: "slide", p: ["M3.2 10.8 12 4l8.8 6.8", "M5.6 9.6V19a1.4 1.4 0 0 0 1.4 1.4h10a1.4 1.4 0 0 0 1.4-1.4V9.6", "M10 20.4v-5.2h4v5.2"] },
  layers: { m: "bob", p: ["M12 3.2 3.4 7.6 12 12l8.6-4.4Z", "M3.4 12 12 16.4 20.6 12", "M3.4 16.4 12 20.8l8.6-4.4"] },
  work: { m: "slide", p: ["M3.4 7.6A2 2 0 0 1 5.4 5.6h3.4l2 2.6h7.8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5.4a2 2 0 0 1-2-2Z", "M3.4 13.4h17.2"] },
  talk: { m: "bob", p: ["M4 6.6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v7.6a2 2 0 0 1-2 2h-5.6L7.6 20v-3.8H6a2 2 0 0 1-2-2Z", "M8.4 10.4h7.2"] },
  send: { m: "fly", p: ["M20.4 3.6 3.6 10.4l6.6 2.6 2.6 6.6Z", "m10.2 13-.6 5.4 3-3.4"] },
  arrow: { m: "slide", p: ["M4 12h14.4", "m12.8 6.4 5.6 5.6-5.6 5.6"] },
  diagonal: { m: "diag", p: ["M7.6 16.4 16.4 7.6", "M9.2 7.6h7.2v7.2"] },
  mail: { m: "slide", p: ["M3.6 7.6a2 2 0 0 1 2-2h12.8a2 2 0 0 1 2 2v8.8a2 2 0 0 1-2 2H5.6a2 2 0 0 1-2-2Z", "m3.9 8 8.1 5.4L20.1 8"] },
  pin: { m: "bob", p: ["M12 20.8s6.6-5.8 6.6-10.4a6.6 6.6 0 1 0-13.2 0c0 4.6 6.6 10.4 6.6 10.4Z"], c: [[12, 10.2, 2.4]] },
  external: { m: "diag", p: ["M14.2 4.4h5.4v5.4", "M19.6 4.4 11 13", "M17.6 13.6v5a1.6 1.6 0 0 1-1.6 1.6H5.8a1.6 1.6 0 0 1-1.6-1.6V8.4a1.6 1.6 0 0 1 1.6-1.6h4.8"] },
  code: { m: "slide", p: ["m8.4 8-4.2 4 4.2 4", "m15.6 8 4.2 4-4.2 4", "M13.4 5.6 10.6 18.4"] },
  server: { m: "pulse", p: ["M4 5.6h16v5.2H4z", "M4 13.2h16v5.2H4z", "M7.4 8.2h.1", "M7.4 15.8h.1", "M11 8.2h4.6", "M11 15.8h4.6"] },
  spark: { m: "spin", p: ["M12 3.2 13.7 9l5.8 1.7-5.8 1.7L12 18.2l-1.7-5.8-5.8-1.7L10.3 9Z", "M18.4 15.4l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7Z"] },
  heart: { m: "beat", p: ["M12 20.4s-7.6-4.6-7.6-10a4.3 4.3 0 0 1 7.6-2.7 4.3 4.3 0 0 1 7.6 2.7c0 5.4-7.6 10-7.6 10Z"] },
  laugh: { m: "beat", p: ["M8.2 10.6 9.6 9.2 11 10.6", "M13 10.6 14.4 9.2 15.8 10.6", "M7.8 13.6c1 2.6 3 3.8 4.2 3.8s3.2-1.2 4.2-3.8", "M4.6 12.2c-.8.6-1 1.6-.4 2.4", "M19.4 12.2c.8.6 1 1.6.4 2.4"], c: [[12, 12, 8.6]] },
  close: { m: "spin", p: ["m6.4 6.4 11.2 11.2", "m17.6 6.4-11.2 11.2"] },
  check: { m: "slide", p: ["m5.2 12.6 4.6 4.6L18.8 7.4"] },
  cookie: { m: "spin", p: ["M20.6 12.4a8.6 8.6 0 1 1-9-9 4.6 4.6 0 0 0 4.4 4.6 4.6 4.6 0 0 0 4.6 4.4Z"], c: [[9.6, 10, 1], [14, 14.6, 1], [9.2, 15.6, 1]] },
  shield: { m: "pulse", p: ["M12 3.4 5 6v6c0 4.4 3 7.4 7 8.6 4-1.2 7-4.2 7-8.6V6Z", "m9.2 12 2 2 3.6-3.8"] },
  filter: { m: "bob", p: ["M4 5.6h16l-6.4 7.4v5.6l-3.2 2v-7.6Z"] },
  menu: { m: "none", p: ["M5 9.4h14", "M5 14.6h14"] },
  node: { m: "spin", p: ["M12 3.2 20 7.6v8.8L12 20.8 4 16.4V7.6Z", "M9.4 9.6v4.8c0 .9.8 1.4 1.8 1.4s1.8-.5 1.8-1.4V9.6", "M13 12h2.4c.9 0 1.4.6 1.4 1.4s-.5 1.4-1.4 1.4h-1.6"] },
  html: { m: "slide", p: ["M5 4.2 6.5 19 12 20.6 17.5 19 19 4.2Z", "M15.6 8.2H8.6l.3 3.6h6.2l-.4 4-2.7.8-2.7-.8-.2-1.8"] },
  css: { m: "slide", p: ["M5 4.2 6.5 19 12 20.6 17.5 19 19 4.2Z", "M15.6 8.2H8.6l.4 3.6h6.2", "m15 11.8-.4 4-2.6.8-2.7-.8-.2-1.8"] },
  json: { m: "pulse", p: ["M9.6 4.4c-2.2 0-1.4 4.4-3.6 7.6 2.2 3.2 1.4 7.6 3.6 7.6", "M14.4 4.4c2.2 0 1.4 4.4 3.6 7.6-2.2 3.2-1.4 7.6-3.6 7.6"], c: [[12, 12, 1.1]] },
  cpp: { m: "slide", p: ["M14.4 8.8a4.4 4.4 0 1 0 0 6.4", "M17.6 10.4v3.2", "M16 12h3.2", "M21.2 10.4v3.2", "M19.6 12h3.2"] },
  python: { m: "bob", p: ["M9.4 10.6V6.6A2.4 2.4 0 0 1 11.8 4.2h1.2a2.4 2.4 0 0 1 2.4 2.4v2.8H8.8A3 3 0 0 0 5.8 12.4v1", "M14.6 13.4v4A2.4 2.4 0 0 1 12.2 19.8H11a2.4 2.4 0 0 1-2.4-2.4v-2.8h6.6a3 3 0 0 0 3-3v-1"], c: [[11.4, 6.9, 0.6], [12.6, 17.1, 0.6]] },
  mariadb: { m: "wave", p: ["M4.6 7c0-1.7 3.3-3 7.4-3s7.4 1.3 7.4 3-3.3 3-7.4 3-7.4-1.3-7.4-3Z", "M4.6 7v10c0 1.7 3.3 3 7.4 3s7.4-1.3 7.4-3V7", "M8.4 16.4c1.9-2.2 4.8-2.4 6.8-.5"] },
  mysql: { m: "wave", p: ["M4.6 7c0-1.7 3.3-3 7.4-3s7.4 1.3 7.4 3-3.3 3-7.4 3-7.4-1.3-7.4-3Z", "M4.6 7v10c0 1.7 3.3 3 7.4 3s7.4-1.3 7.4-3V7", "M4.6 12c0 1.7 3.3 3 7.4 3s7.4-1.3 7.4-3"] },
  docker: { m: "wave", p: ["M3.4 11.6h14.2v3.6a5 5 0 0 1-5 5h-4.2a5 5 0 0 1-5-5Z", "M6.4 8.6h2.6v2.6H6.4z", "M10.2 8.6h2.6v2.6h-2.6z", "M10.2 5.6h2.6v2.6h-2.6z", "M17.6 11.6c1.8 0 3-.8 3.6-2"] },
  git: { m: "spin", p: ["M6.4 7.4v9.2", "M6.4 12h5.2a3 3 0 0 0 3-3"], c: [[6.4, 5, 2], [6.4, 19, 2], [16.4, 8.4, 2]] },
  github: { m: "bob", p: ["M15.4 20.4v-3.2c0-1-.3-1.7-.9-2.2 3-.3 5.6-1.5 5.6-5.8a4.5 4.5 0 0 0-1.2-3.1 4.2 4.2 0 0 0-.1-3.1s-1-.3-3.3 1.2a11.2 11.2 0 0 0-5.8 0C7.4 2.7 6.4 3 6.4 3a4.2 4.2 0 0 0-.1 3.1 4.5 4.5 0 0 0-1.2 3.1c0 4.3 2.6 5.5 5.6 5.8-.4.4-.7 1-.8 1.8-1.8.8-3.3-.5-4.1-1.5", "M8.6 20.4v-3.2"] },
  ubuntu: { m: "spin", p: ["M12 3.6a8.4 8.4 0 1 1 0 16.8 8.4 8.4 0 0 1 0-16.8Z"], c: [[12, 6.4, 1.6], [7.2, 15.2, 1.6], [16.8, 15.2, 1.6]] },
  termius: { m: "pulse", p: ["M3.8 6.4h16.4v11.2H3.8z", "m8 10.4 2.6 2L8 14.4", "M13.2 14.4h3.6"] },
  pterodactyl: { m: "fly", p: ["M3.2 8.6c5-3 11.2-2.6 18 1.4l-5.4 1 2.6 3-4.6 1 .8 3.4-6-3.4Z", "M9 11.4h.1"] },
  smtp: { m: "fly", p: ["M3.6 7.6a2 2 0 0 1 2-2h12.8a2 2 0 0 1 2 2v5.6", "m3.9 8 8.1 5.4L20.1 8", "M3.6 12.6v3.8a2 2 0 0 0 2 2h6.6", "M16 20.4V15", "m13.6 17.2 2.4-2.4 2.4 2.4"] },
  claude: { m: "spin", p: ["M12 3.4v17.2", "M4.6 7.6 19.4 16.4", "M4.6 16.4 19.4 7.6"] },
  chatgpt: { m: "spin", p: ["M12 3.2 20 7.6v8.8L12 20.8 4 16.4V7.6Z", "m8 9.8 4 2.2 4-2.2", "M12 12v4.8"] },
  gemini: { m: "pulse", p: ["M12 3.2c.7 4.6 4.5 8.4 9.1 9.1-4.6.7-8.4 4.5-9.1 9.1-.7-4.6-4.5-8.4-9.1-9.1 4.6-.7 8.4-4.5 9.1-9.1Z"] },
  deepseek: { m: "wave", p: ["M3.2 13.2c3.2-1.2 5.4-4.2 9.2-4.2s7 2.2 9.2 5.2c-3 2.2-6.2 3.2-9.2 3.2s-7-1.2-9.2-4.2Z", "M6.6 9.2c.6-1.8 2-3.2 3.8-3.8"], c: [[14.6, 12.4, 0.9]] },
  ollama: { m: "bob", p: ["M9 20.4v-4.6a3 3 0 0 1 6 0v4.6", "M9.2 15.4c-1.6-1-2.2-3-2.2-5.2a5 5 0 0 1 10 0c0 2.2-.6 4.2-2.2 5.2", "m8.6 6.2-.6-3 2.8 1.8", "m15.4 6.2.6-3-2.8 1.8"] },
  postman: { m: "fly", p: ["M12 3.6a8.4 8.4 0 1 1 0 16.8 8.4 8.4 0 0 1 0-16.8Z", "m8.4 15.6 3.6-7.2 3.6 7.2-3.6-1.8Z"] },
  discord: { m: "bob", p: ["M8.8 17.6s-3.2-1-4.2-4.6c1-3.6 3-5.6 3-5.6l1.8-.8.8 1.6a10.6 10.6 0 0 1 5.2 0l.8-1.6 1.8.8s2 2 3 5.6c-1 3.6-4.2 4.6-4.2 4.6l-1.2-1.8", "M8.6 16.4c2.4 1.2 4.4 1.2 6.8 0"], c: [[9.8, 12.4, 1], [14.2, 12.4, 1]] },
  telegram: { m: "fly", p: ["M20.8 4.2 3.6 10.8l4.8 1.8L20.8 4.2Z", "m8.4 12.6 12.4-8.4-3.4 15.6-5.2-4", "M8.4 12.6v4.8l3.2-3.2"] },
  instagram: { m: "pulse", p: ["M7.4 4.4h9.2a3 3 0 0 1 3 3v9.2a3 3 0 0 1-3 3H7.4a3 3 0 0 1-3-3V7.4a3 3 0 0 1 3-3Z"], c: [[12, 12, 3.6], [16.4, 7.6, 0.9]] },
  x: { m: "diag", p: ["m5.2 5.2 13.6 13.6", "m18.8 5.2-13.6 13.6"] },
  linkedin: { m: "bob", p: ["M5.4 9.6v10", "M10.2 19.6v-10", "M10.2 13.6a3.6 3.6 0 0 1 7.2 0v6"], c: [[5.4, 5.2, 1.7]] },
  youtube: { m: "pulse", p: ["M3.6 8.6a2.6 2.6 0 0 1 2.6-2.6h11.6a2.6 2.6 0 0 1 2.6 2.6v6.8a2.6 2.6 0 0 1-2.6 2.6H6.2a2.6 2.6 0 0 1-2.6-2.6Z", "m10.4 9.6 4.6 2.4-4.6 2.4Z"] },
  memory: { m: "pulse", p: ["M6.4 6.4h11.2v11.2H6.4z", "M9.6 9.6h4.8v4.8H9.6z", "M9.6 3.6v2.8", "M14.4 3.6v2.8", "M9.6 17.6v2.8", "M14.4 17.6v2.8", "M3.6 9.6h2.8", "M3.6 14.4h2.8", "M17.6 9.6h2.8", "M17.6 14.4h2.8"] }
};

export function icon(name, size = 20, extra = "") {
  const data = ICONS[name];
  if (!data) return null;
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("width", String(size));
  svg.setAttribute("height", String(size));
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "1.5");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("focusable", "false");
  svg.setAttribute("class", `ic ic--${data.m} ${extra}`.trim());

  for (const d of data.p || []) {
    const path = document.createElementNS(NS, "path");
    path.setAttribute("d", d);
    svg.appendChild(path);
  }

  for (const [cx, cy, r] of data.c || []) {
    const circle = document.createElementNS(NS, "circle");
    circle.setAttribute("cx", String(cx));
    circle.setAttribute("cy", String(cy));
    circle.setAttribute("r", String(r));
    svg.appendChild(circle);
  }

  return svg;
}

export function mountIcons(scope = document) {
  scope.querySelectorAll("[data-ic]").forEach((slot) => {
    if (slot.firstElementChild) return;
    const size = Number(slot.dataset.icSize || 20);
    const node = icon(slot.dataset.ic, size);
    if (node) slot.appendChild(node);
  });
}

// Real 3D icons for the navbar: two faces on a card that flips in true perspective
// space (CSS transform-style: preserve-3d), not a flat CSS "wiggle". Reliable,
// GPU-friendly, no SMIL involved.
export function icon3D(name, size = 18) {
  const front = icon(name, size);
  const back = icon(name, size);
  if (!front || !back) return null;

  const wrap = document.createElement("span");
  wrap.className = "ic3d";
  wrap.style.width = `${size}px`;
  wrap.style.height = `${size}px`;

  const idle = document.createElement("span");
  idle.className = "ic3d__idle";

  const flip = document.createElement("span");
  flip.className = "ic3d__flip";

  const faceFront = document.createElement("span");
  faceFront.className = "ic3d__face ic3d__face--front";
  faceFront.appendChild(front);

  const faceBack = document.createElement("span");
  faceBack.className = "ic3d__face ic3d__face--back";
  faceBack.appendChild(back);

  flip.append(faceFront, faceBack);
  idle.appendChild(flip);
  wrap.appendChild(idle);
  return wrap;
}

export function mount3DIcons(scope = document) {
  scope.querySelectorAll("[data-ic3d]").forEach((slot) => {
    if (slot.firstElementChild) return;
    const size = Number(slot.dataset.icSize || 20);
    const node = icon3D(slot.dataset.ic3d, size);
    if (node) slot.appendChild(node);
  });
}
