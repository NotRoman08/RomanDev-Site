// Copyright (c) 2023-2026 Roman — romandev.it — RomanDev Attribution License 1.0
import { $, el, clean } from "./util.js";
import { SITE, STEPS } from "./config.js";

export function initContact() {
  const input = $("#talkInput");
  const next = $("#talkNext");
  const hint = $("#talkHint");
  const stepNow = $("#stepNow");
  const stepAll = $("#stepAll");
  const label = $("#talkLabel");
  const pot = $("#talkPot");
  const bars = $("#stepBars");
  if (!input || !next) return;

  const answers = Object.create(null);
  let index = 0;
  let lastSubmit = 0;

  if (stepAll) stepAll.textContent = String(STEPS.length).padStart(2, "0");
  if (bars) STEPS.forEach(() => bars.appendChild(el("span", {})));

  const say = (text, tone) => {
    if (!hint) return;
    hint.textContent = text;
    if (tone) hint.dataset.tone = tone;
    else delete hint.dataset.tone;
  };

  const paint = () => {
    const step = STEPS[index];
    if (stepNow) stepNow.textContent = String(index + 1).padStart(2, "0");
    if (bars) Array.from(bars.children).forEach((bar, i) => {
      if (i <= index) bar.dataset.on = "1";
      else delete bar.dataset.on;
    });
    input.type = step.type;
    input.value = answers[step.key] || "";
    input.placeholder = step.placeholder;
    input.maxLength = step.max;
    input.setAttribute("autocomplete", step.key === "email" ? "email" : "off");
    input.setAttribute("enterkeyhint", index === STEPS.length - 1 ? "send" : "next");
    if (label) label.textContent = step.label;
    say(step.hint);
  };

  const compose = () => {
    const subject = `[romandev.it] ${answers.topic}`;
    const body = [
      `Nome: ${answers.name}`,
      `Email: ${answers.email}`,
      `Argomento: ${answers.topic}`,
      "",
      answers.message
    ].join("\n");
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const advance = () => {
    const now = Date.now();
    if (now - lastSubmit < 420) return;
    lastSubmit = now;

    if (pot && pot.value !== "") {
      say("Richiesta bloccata.", "error");
      return;
    }

    const step = STEPS[index];
    const value = clean(input.value, step.max);

    if (!step.test(value)) {
      say(step.error, "error");
      return;
    }

    answers[step.key] = value;

    if (index < STEPS.length - 1) {
      index += 1;
      paint();
      input.focus({ preventScroll: true });
      return;
    }

    say("Apro la mail con tutto già dentro. Se non parte, scrivi a roman@romandev.it.", "ok");
    input.value = "";
    input.blur();
    compose();
  };

  next.addEventListener("click", advance);

  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      advance();
    }
    if (event.key === "Escape" && index > 0) {
      index -= 1;
      paint();
    }
  });

  paint();
}
