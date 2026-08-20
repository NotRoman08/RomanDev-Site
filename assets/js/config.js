// Copyright (c) 2023-2026 Roman — romandev.it — RomanDev Attribution License 1.0
export const SITE = Object.freeze({
  name: "RomanDev",
  handle: "Nottinooo",
  email: "roman@romandev.it",
  place: "Italia · Emilia Romagna",
  origin: "https://www.romandev.it"
});

export const STACK = Object.freeze([
  {
    id: "code",
    index: "01",
    icon: "code",
    title: "Linguaggi e runtime",
    note: "I linguaggi con cui scrivo backend, script e piccoli tool, ogni giorno.",
    items: [
      { name: "Node.js", icon: "node", logo: "node.svg", meta: "runtime" },
      { name: "HTML", icon: "html", logo: "html.svg", meta: "markup" },
      { name: "CSS", icon: "css", logo: "css.svg", meta: "stile" },
      { name: "JSON", icon: "json", meta: "dati" },
      { name: "C++", icon: "cpp", logo: "cpp.svg", meta: "compilato" },
      { name: "Python", icon: "python", logo: "python.svg", meta: "scripting" }
    ]
  },
  {
    id: "infra",
    index: "02",
    icon: "server",
    title: "Dati, infrastruttura, deploy",
    note: "Database, container e server che tengono tutto online, ventiquattr'ore su ventiquattro.",
    items: [
      { name: "MariaDB", icon: "mariadb", logo: "mariadb.svg", meta: "database" },
      { name: "MySQL", icon: "mysql", logo: "mysql.svg", meta: "database" },
      { name: "Docker", icon: "docker", logo: "docker.svg", meta: "container" },
      { name: "Git", icon: "git", logo: "git.svg", meta: "versioning" },
      { name: "GitHub", icon: "github", logo: "github.svg", meta: "remoto" },
      { name: "Ubuntu", icon: "ubuntu", logo: "ubuntu.svg", meta: "server" },
      { name: "Termius", icon: "termius", logo: "termius.svg", meta: "ssh" },
      { name: "Pterodactyl", icon: "pterodactyl", meta: "pannello" },
      { name: "SMTP", icon: "smtp", meta: "mail" }
    ]
  },
  {
    id: "ai",
    index: "03",
    icon: "spark",
    title: "AI e strumenti",
    note: "Assistenti e strumenti che uso ogni giorno per scrivere, fare debug e spedire più in fretta.",
    items: [
      { name: "Claude", icon: "claude", logo: "claude.svg", meta: "assistente" },
      { name: "ChatGPT", icon: "chatgpt", logo: "chatgpt.svg", meta: "assistente" },
      { name: "Gemini", icon: "gemini", logo: "gemini.svg", meta: "assistente" },
      { name: "DeepSeek", icon: "deepseek", logo: "deepseek.svg", meta: "assistente" },
      { name: "Ollama", icon: "ollama", logo: "ollama.svg", meta: "locale" },
      { name: "Postman", icon: "postman", logo: "postman.svg", meta: "api" }
    ]
  }
]);

export const PROJECTS = Object.freeze([
  {
    title: "RomanDev — Sito personale",
    year: "2026",
    badge: "Sito",
    featured: true,
    image: "romandev-site.webp",
    alt: "Home page del portfolio RomanDev, tema scuro con firma e memoji",
    lead: "",
    text: "Il sito che stai guardando in questo momento: portfolio statico, zero dipendenze, zero CDN. CSP rigida senza unsafe-inline, icone disegnate a mano, PWA offline-first.",
    metrics: [],
    tags: ["HTML", "CSS", "JavaScript", "PWA"],
    repo: "https://github.com/Nottinooo/RomanDev-Site",
    live: "https://romandev.it"
  },
  {
    title: "Coming soon...",
    year: "2026",
    badge: "Plugin",
    featured: false,
    image: "coming-soon.webp",
    alt: "Coming soon",
    lead: "",
    text: "Prossimamente...",
    metrics: [],
    tags: [],
    repo: "",
    live: ""
  }
//  {
//    title: "Nome",
//    year: "2026",
//    badge: "Plugin",
//    featured: true,
//    image: "vss.webp",
//    alt: "Descrizione alternativa",
//    lead: "Descrizione breve del progetto.",
//    text: "descrizione lunga",
//    metrics: [
//      { k: "Sessioni gestite", v: "1.2k+" },
//      { k: "Tempo per report", v: "0 min" }
//    ],
//    tags: ["Java", "Paper", "HTML", "Tooling"],
//    repo: "https://github.com/Nottinooo/valdoria-screenshare",
//    live: ""
//  },
]);

export const SOCIALS = Object.freeze([
  { name: "GitHub", url: "https://github.com/Nottinooo", icon: "github", logo: "github.svg" },
  { name: "Discord", url: "https://discord.romandev.it", icon: "discord", logo: "discord.svg" },
  { name: "Telegram", url: "https://t.me/notroman", icon: "telegram", logo: "telegram.svg" },
  { name: "Instagram", url: "https://instagram.com/flexin_roman", icon: "instagram", logo: "instagram.svg" },
//  { name: "X", url: "https://x.com/, icon: "x", logo: "x.svg" },
//  { name: "LinkedIn", url: "https://linkedin.com/in/", icon: "linkedin", logo: "linkedin.svg" },
//  { name: "YouTube", url: "https://youtube.com/@", icon: "youtube", logo: "youtube.svg" }
]);

export const STEPS = Object.freeze([
  {
    key: "email",
    label: "Indirizzo email",
    placeholder: "[ la tua email ]",
    type: "email",
    max: 254,
    hint: "Ti rispondo dalla stessa casella, roman@romandev.it.",
    test: (v) => /^[^\s@<>"'`]{1,64}@[a-z0-9.-]{2,190}\.[a-z]{2,24}$/i.test(v),
    error: "Email non valida. Serve nel formato nome@dominio.it."
  },
  {
    key: "name",
    label: "Come ti chiami",
    placeholder: "[ nome o nickname ]",
    type: "text",
    max: 60,
    hint: "Basta il nome con cui vuoi che ti chiami.",
    test: (v) => v.length >= 2 && v.length <= 60,
    error: "Servono almeno due caratteri."
  },
  {
    key: "topic",
    label: "Di cosa si tratta",
    placeholder: "[ bot, plugin, sito, server… ]",
    type: "text",
    max: 80,
    hint: "Una parola chiave è sufficiente.",
    test: (v) => v.length >= 3 && v.length <= 80,
    error: "Scrivi almeno tre caratteri."
  },
  {
    key: "message",
    label: "Il messaggio",
    placeholder: "[ raccontami il progetto ]",
    type: "text",
    max: 900,
    hint: "Ultimo step: poi apro la mail già compilata.",
    test: (v) => v.length >= 10 && v.length <= 900,
    error: "Almeno dieci caratteri, così capisco il contesto."
  }
]);

export const CONSENT = Object.freeze({
  key: "romandev.consent.v1",
  months: 6,
  groups: [
    { id: "necessary", name: "Necessari", locked: true, text: "Tengono in piedi il sito: preferenze di consenso e cache offline. Senza questi non funziona niente." },
    { id: "preferences", name: "Preferenze", locked: false, text: "Ricordano scelte come l'animazione ridotta e la sezione visitata per ultima." },
    { id: "stats", name: "Statistiche", locked: false, text: "Conteggio anonimo delle visite, aggregato e senza identificatori. Oggi non è attivo nessuno strumento." }
  ]
});
