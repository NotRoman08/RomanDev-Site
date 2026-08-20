<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://shieldcn.dev/header/glow.svg?title=RomanDev&subtitle=Portfolio+statico+%C2%B7+zero+dipendenze+%C2%B7+offline-first&logo=lu:Terminal&logoColor=a1a1aa&theme=zinc&mode=dark&bg=07060c&size=wide">
    <img alt="RomanDev — Junior Developer" src="https://shieldcn.dev/header/glow.svg?title=RomanDev&subtitle=Portfolio+statico+%C2%B7+zero+dipendenze+%C2%B7+offline-first&logo=lu:Terminal&theme=zinc&mode=light&size=wide">
  </picture>
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://shieldcn.dev/group/github/stars/Nottinooo/RomanDev-Site+github/forks/Nottinooo/RomanDev-Site+github/commits/Nottinooo/RomanDev-Site+github/license/Nottinooo/RomanDev-Site.svg?variant=outline&size=xs&mode=dark">
    <img alt="Stato del repository" src="https://shieldcn.dev/group/github/stars/Nottinooo/RomanDev-Site+github/forks/Nottinooo/RomanDev-Site+github/commits/Nottinooo/RomanDev-Site+github/license/Nottinooo/RomanDev-Site.svg?variant=outline&size=xs&mode=light">
  </picture>
</p>

<p align="center">
  <a href="https://romandev.it"><img alt="Sito online" src="https://shieldcn.dev/badge/sito-romandev.it-18181b.svg?variant=outline&size=xs&mode=dark&logo=lu:Globe"></a>
  <img alt="Zero dipendenze" src="https://shieldcn.dev/badge/dipendenze-0-18181b.svg?variant=outline&size=xs&mode=dark&logo=lu:Package">
  <img alt="Nessun build step" src="https://shieldcn.dev/badge/build-nessuno-18181b.svg?variant=outline&size=xs&mode=dark&logo=lu:Zap">
  <img alt="PWA offline-first" src="https://shieldcn.dev/badge/PWA-offline--first-18181b.svg?variant=outline&size=xs&mode=dark&logo=pwa">
  <img alt="CSP rigida" src="https://shieldcn.dev/badge/CSP-strict-18181b.svg?variant=outline&size=xs&mode=dark&logo=lu:ShieldCheck">
  <img alt="Stack" src="https://shieldcn.dev/badge/stack-HTML+%C2%B7+CSS+%C2%B7+JS-18181b.svg?variant=outline&size=xs&mode=dark&logo=html5">
</p>

---

# RomanDev — Sito personale

Il codice sorgente di **[romandev.it](https://romandev.it)**, il portfolio di Roman (`Nottinooo`): junior developer, backend Node.js, infrastrutture Docker e database, bot e plugin per community.

È un sito **statico puro**. Nessun framework, nessun bundler, nessuna CDN, nessuna dipendenza esterna: solo HTML, CSS e JavaScript moduli nativi, serviti così come sono nel repository.

## Caratteristiche

- **Zero dipendenze e zero build.** Non c'è `package.json`, non c'è una cartella `node_modules`, non c'è un passaggio di compilazione. Quello che leggi è quello che viene servito.
- **Content Security Policy rigida.** `default-src 'none'`, nessun `unsafe-inline`, script consentiti solo dalla stessa origine e con hash. La stessa policy è replicata sia nel `<meta>` della pagina sia negli header del server.
- **PWA offline-first.** Un service worker mette in cache lo shell dell'applicazione e mostra una pagina dedicata quando la connessione manca.
- **Tema scuro nativo.** Palette dichiarata in `assets/css/tokens.css`, `color-scheme: dark`, superfici piatte e contrasti misurati.
- **Motion rispettoso.** Tilt su avatar e card, scena animata di sfondo, il tutto disattivato automaticamente con `prefers-reduced-motion` e sui dispositivi touch.
- **SEO e social pronti.** Canonical, Open Graph, Twitter Card, JSON-LD di tipo `Person`, `sitemap.xml` e `robots.txt`.
- **Pagine di errore proprie** per 403, 404 e 500, più la pagina offline.
- **Pagine legali** per licenza, privacy e cookie, con banner di consenso gestito lato client.

## Struttura

```
.
├── index.html                 pagina unica: hero, stack, progetti, contatti
├── 403.html 404.html 500.html pagine di errore
├── offline.html               fallback del service worker
├── cookie.html                informativa cookie
├── privacy.html               informativa privacy
├── licenza.html               termini di licenza estesi
├── manifest.webmanifest       manifest PWA
├── sw.js                      service worker (cache dello shell)
├── robots.txt
├── sitemap.xml
├── LICENSE.md
├── assets/
│   ├── css/
│   │   ├── tokens.css         variabili: colori, spaziature, tipografia
│   │   ├── base.css           reset e stili di base
│   │   ├── layout.css         griglie e sezioni
│   │   ├── components.css     card, bottoni, badge, nav
│   │   ├── showcase.css       vetrina progetti
│   │   ├── motion.css         transizioni e animazioni
│   │   ├── responsive.css     breakpoint
│   │   └── doc.css            stili delle pagine legali
│   ├── js/
│   │   ├── main.js            entry point (modulo ES)
│   │   ├── config.js          contenuti: stack, progetti, dati del sito
│   │   ├── render.js          rendering delle sezioni dal config
│   │   ├── boot.js            schermata di avvio
│   │   ├── nav.js             navigazione e scroll spy
│   │   ├── showcase.js        vetrina progetti
│   │   ├── contact.js         sezione contatti
│   │   ├── scene.js           sfondo animato
│   │   ├── consent.js         banner cookie
│   │   ├── icons.js           icone disegnate a mano
│   │   ├── easter.js          easter egg
│   │   ├── page.js            script delle pagine secondarie
│   │   └── util.js            utility condivise
│   ├── fonts/                 RomanDisplay.woff2, RomanText.woff2
│   ├── img/                   loghi, screenshot progetti, icone PWA, cover OG
│   └── security.txt           contatto per segnalazioni di sicurezza
└── deploy/
    ├── nginx.conf             server block completo con header di sicurezza
    ├── .htaccess              equivalente per Apache
    ├── _headers               equivalente per Netlify e Cloudflare Pages
    └── vercel.json            equivalente per Vercel
```

## Contenuti

Stack, progetti e dati anagrafici del sito non sono scritti a mano nell'HTML: vivono in `assets/js/config.js` e vengono renderizzati a runtime da `render.js`.

Per aggiungere un progetto è sufficiente inserire un oggetto in `PROJECTS`:

```js
{
  title: "Nome del progetto",
  year: "2026",
  badge: "Plugin",
  featured: false,
  image: "nome-file.webp",
  alt: "Descrizione dell'immagine",
  text: "Due righe su cosa fa e perché esiste.",
  tags: ["Node.js", "Docker"],
  repo: "https://github.com/...",
  live: "https://..."
}
```

Lo stesso vale per `STACK`, diviso in tre gruppi: linguaggi e runtime, dati e infrastruttura, AI e strumenti.

## Avvio in locale

Il sito usa moduli ES e un service worker, quindi va servito via HTTP: aprire `index.html` con `file://` non funziona.

```bash
git clone https://github.com/Nottinooo/RomanDev-Site.git
cd RomanDev-Site

python3 -m http.server 8080
# oppure
npx serve .
```

Poi apri `http://localhost:8080`.

> **Nota sui font.** `assets/fonts/` contiene solo un `.gitkeep`: i file `RomanDisplay.woff2` e `RomanText.woff2` non sono versionati. In locale il browser ricadrà sui font di sistema.

## Deploy

Basta caricare il contenuto della repository nella root del server web. L'unica cosa da configurare sono gli header: la cartella `deploy/` contiene la stessa configurazione tradotta per quattro piattaforme.

| Piattaforma | File da usare |
| --- | --- |
| Nginx | `deploy/nginx.conf` |
| Apache | `deploy/.htaccess` |
| Netlify, Cloudflare Pages | `deploy/_headers` |
| Vercel | `deploy/vercel.json` |

Header applicati in tutte e quattro le configurazioni:

- `Content-Security-Policy` — `default-src 'none'`, tutto il resto sulla stessa origine
- `Strict-Transport-Security` — due anni, sottodomini inclusi, con preload
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy` — fotocamera, microfono, geolocalizzazione, pagamenti e USB disattivati
- `Cross-Origin-Opener-Policy` e `Cross-Origin-Resource-Policy` su `same-origin`

Politica di cache: `assets/` è immutabile per un anno, `index.html` è sempre rivalidato, `sw.js` non viene mai messo in cache.

### Aggiornare il service worker

Dopo ogni modifica ai file elencati in `SHELL`, va incrementata la costante `VERSION` in `sw.js`. Senza quel passaggio i visitatori di ritorno continueranno a vedere la versione in cache.

```js
const VERSION = "romandev-v5";
```

## Sicurezza

Segnalazioni a **roman@romandev.it**, come indicato in `assets/security.txt`.

## Licenza

Il codice è distribuito sotto **RomanDev Attribution License 1.0**: riuso consentito con credito visibile obbligatorio. Per i lavori derivati è disponibile in alternativa la **GNU GPL v3**, il cui testo integrale si trova in [`LICENSE.md`](LICENSE.md).

I termini completi, in italiano, sono su [romandev.it/licenza.html](https://romandev.it/licenza.html).

Restano esclusi dalla licenza i contenuti personali: nome, firma, memoji, immagini dei progetti, testi biografici e font.

## Contatti

- Sito — [romandev.it](https://romandev.it)
- Email — roman@romandev.it
- GitHub — [@Nottinooo](https://github.com/Nottinooo)

<p align="center">
  <sub>Badge generati con <a href="https://shieldcn.dev">shieldcn</a> · <code>npx shieldcn-cli</code></sub>
</p>
