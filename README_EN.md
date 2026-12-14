[简体中文](README.md) | **English**

# Apex

## Taycho OS 1.1

This is the Ntarstudio homepage. Select the 玖 profile card for [@ntars](https://github.com/ntars), repositories and contributions. Expand the desktop project list to browse 16 projects, or open the guided tour for three featured examples.

| Featured project | In-browser example | Links |
| --- | --- | --- |
| Ondra | Choose a memory in a scripted conversation | [Website](https://ai.ntars.cn/) · [Repository](https://github.com/ntars/Ondra) |
| Serica | Compare a Chinese program with four target languages | [Repository](https://github.com/ntars/Serica) |
| Xael | Select a date and view the lunar calendar | [Website](https://x.ntars.cn/) · [Repository](https://github.com/ntars/Xael) |

The public GitHub snapshot dated 2026-12-14 covers 18 repositories. The profile repository and one fork appear only in the GitHub view. The examples run locally without contacting an AI model, a compiler or the GitHub API. The browser stores preferences and bookmarks locally.

### Preview and maintenance

- Open `index.html` directly or run `python -m http.server 8000 --bind 127.0.0.1` at the repository root and visit <http://127.0.0.1:8000/>. Serve the single HTML file and retain existing domain verification files. Preserve the inline script bytes so the CSP hash stays valid.
- [Development sources](./taycho/README.md) live in `taycho/`. From there, use Node.js 24 and pnpm 11.25.0 to run `pnpm install --frozen-lockfile`, `pnpm check`, `pnpm test` and `pnpm build`. Copy `dist/index.html` to the repository root, then run `node scripts/check-page.mjs ../index.html`.
- The homepage uses native browser APIs and renders the landscape from elevation data. Previous assets, `manifest.json` and `sw.js` remain in the repository. The homepage does not register a service worker. Check the upgrade path in a browser with the previous site cached before deployment.
- Website code follows the [MIT license](./LICENSE). See [third-party notices](./THIRD-PARTY.md) and [sources](./taycho/SOURCES.md) for fonts, elevation data, brand marks and development tools.

<details>
<summary>Previous homepage documentation and project index</summary>

The following notes describe the earlier homepage. Use the instructions and project counts above for the current version.

**The official site of Ntarstudio — and the index to three projects.**

> **This repository has two roles**: it is the source of the studio's homepage (one HTML file, one stylesheet, a handful of plain scripts), and it is **the index to three projects**. This document focuses on the latter: what each project is, how far it has got, and where to look. The site's own implementation is compressed into Chapter 5 and deliberately kept short.

![Status](https://img.shields.io/badge/status-online-2ea44f?style=flat-square)
[![GitHub license](https://img.shields.io/github/license/ntars/Apex?style=flat-square)](./LICENSE)
[![GitHub Star](https://img.shields.io/github/stars/ntars/Apex?style=flat-square)](https://github.com/ntars/Apex/stargazers)
[![GitHub Fork](https://img.shields.io/github/forks/ntars/Apex?style=flat-square)](https://github.com/ntars/Apex/network/members)
![GitHub Repo size](https://img.shields.io/github/repo-size/ntars/Apex?style=flat-square&color=3cb371)

[![Live](https://img.shields.io/badge/live-www.ntars.cn-0078d4.svg?style=flat-square)](https://www.ntars.cn/)
[![Projects](https://img.shields.io/badge/projects-15-8957e5.svg?style=flat-square)](#)
[![Build](https://img.shields.io/badge/build-none-2ea44f.svg?style=flat-square)](#)

---

## 1. Name and Positioning

> **仓库描述 / Description**：`星玖工作室官网与三个开源项目总索引：一个 HTML、一份样式表、几个原生脚本 | The Ntarstudio official site and an index of three open-source projects, in one HTML file and a stylesheet.`
>
> **话题标签 / Topics**（20 个，仅英文）：`frontend`, `landing-page`, `no-framework`, `personal-website`, `portfolio-site`, `pwa`, `service-worker`, `single-page`, `static-site`, `studio-website`, `vanilla-css`, `vanilla-javascript`, `ntarstudio`, `chinese-website`, `html`, `css`, `javascript`, `dark-mode`, `responsive-design`, `no-dependencies`

**Name**: Apex, meaning summit. As the studio's official site it plays the role of an entrance, not a product.

**One-line positioning**: a zero-dependency, zero-build single-page static site that states three things with the least possible code: who this is, what they build, where to look.

**Three boundaries**:

1. **It is a nameplate, not a showroom.** It carries no product features, no live demos, no embedded documentation. Visitors move on through direct links to each project.
2. **It is static files, not an application.** No backend, no database, no accounts. All content is hard-coded in `index.html`; changing one line of text is one commit.
3. **It is an index, not a content source.** A project's real information lives in its own repository and site. This page summarises and links; it does not duplicate.

**Why this README focuses on the projects**: the "星玖工作室出品" section on the homepage lists all three projects. That list, Chapter 3 of this document, and the GitHub profile README are three renderings of one source. **Anyone who wants a quick picture of what the studio is building only needs this page** — no need to open three repositories.

---

## 2. Overview

### 2.1 Background

Studio homepages usually fail in one of two ways. Either they become CMS-driven multi-page sites that go stale within six months, ending up older than the products; or they become showreels with the first screen buried in animation, leaving visitors unable to find the project links.

### 2.2 Problems addressed

A visitor should obtain three answers immediately on landing: **who this is, what they build, where to look**. If the page takes more than three seconds to answer, it has failed.

### 2.3 Core approach

The site has exactly three responsibilities:

| Responsibility | Approach |
|---|---|
| Establish brand identity | The first screen ties together 星玖工作室 / Ntarstudio / Ntars |
| Point to open-source projects | Six cards linking directly to the canonical addresses |
| State facts honestly | Unreleased and retired information never appears in the page, keywords or structured data |

### 2.4 Use cases

- The official nameplate page of a small independent studio;
- A static site that must stay stable and near-zero maintenance;
- A teaching sample of build-free front-end.

### 2.5 Non-goals

- No accounts, no forms, no cookies, no analytics, no advertising, no backend API;
- No jQuery / Vue / React / UI component library, no Tailwind, no Vite / Webpack / Rollup;
- No `localStorage` writes (the one exception is discussed in 5.1: theme state is deliberately not persisted).

---

## 3. Core Features

The homepage's "星玖工作室出品" section shows three projects in a single Latin alphabetical order; each card states its own status, and the status wording is defined in 3.2.

**The three projects are Ondra, Serica and Xael.** Only the three most representative projects are shown; GitHub hosts them and is not a project.

### 3.1 All projects (A–Z)

> The three projects are listed in a single Latin alphabetical order, not grouped by status; a new project is inserted at its position, never appended. This list, the site `PROJECTS` array and the [ntars profile](https://github.com/ntars/ntars) stay identical. Status wording is defined in 3.2.

#### Ondra (空谷) · Stable release 1.0.0

| | |
|---|---|
| What it is | A plugin-first desktop AI companion: the interface reads only plugin projections; emotion, memory and context are the three core mechanisms; all data stays on the local machine |
| Stack | Flutter (desktop and web) · Cordis 4.1.0 (plugin framework) · dsh kernel (Node) |
| Version | Stable `1.0.3` (tag `1.0.3`) |
| Platforms | macOS / Windows / Android installers are listed on the Release page; web builds; iOS / OHOS have generated projects only |
| License | MIT |
| Entry | <https://ai.ntars.cn/> |
| Repository | <https://github.com/ntars/Ondra> |

Three core mechanisms: emotion (a state variable with inertia), memory (an eleven-link chain) and context (frozen prefix + incremental injection + budget packing). The plugin manifest currently has 18 entries; the assembly layer has 94 active ids, each of which can be toggled.

**Why it is worth a look**: it breaks companionship into mechanisms that can be engineered separately, and the boot-order and plugin-assembly rules follow the Ondra development manual. Only one projection layer sits between the interface and the plugins, so pages never hold plugin internals.

#### Serica · 1.0.0, M9 self-hosting met

| | |
|---|---|
| What it is | A programming language for multi-device sync applications: Chinese throughout, `.serica` sources, the `serica` command, native executables as output |
| Stack | Go (seed compiler stage0) · self-hosting path · LLVM IR / Rust / C / Go emitters |
| Version | `1.0.0` (M9, all three self-hosting criteria met); all four targets connected; `go run ./seed gate` all six gates PASS |
| Scope | 1,928 seed lines against a 5,000-line cap, with per-line attribution; the seed directory is deleted after self-hosting |
| License | MIT |
| Platform | Verified on macOS arm64 only |
| Repository | <https://github.com/ntars/Serica> |

The seed compiler connects three IR layers to four emitter targets (LLVM IR / Rust / C / Go), all of which can produce executables. Chinese punctuation participates in grammar at the lexical layer, and diagnostics report both the code-point column and the display column (`line 3, column 38 (display cell 55)`). **Current boundary**: `go run ./seed gate` still has one Python-front-end consistency failure, and self-hosting has not started; the project makes no release-compatibility claim.

**Why it is worth a look**: it turns "Chinese is not just translated keywords" into checkable engineering constraints — a 5,000-line seed cap, a per-line attribution table, deleting the seed after self-hosting, and an output type that a single `file` command will verify — rather than a document of pure vision.

#### Xael (玄玖灵犀) · Live

| | |
|---|---|
| What it is | A local, offline corpus of Chinese calendrics and mantic literature: 22 features computed from first principles, with no lookup tables and no network |
| Stack | JavaScript (zero dependencies) · PWA · WeChat Mini Program · uni-app |
| Version | `1.1.0` |
| License | MIT |
| Entry | <https://x.ntars.cn/> |
| Repository | <https://github.com/ntars/Xael> |

It covers Four Pillars, Zi Wei Dou Shu, Qi Men Dun Jia, Da Liu Ren, Liu Yao, Mei Hua Yi Shu, Xuan Kong Flying Stars and almanac date selection. The calendar foundation derives new moons from astronomical series in real time instead of relying on a table; twenty public-domain classics serve as base texts, each rule corrected item by item with its evidence tier stated. The WeChat Mini Program and the official account are searchable under the same name.

**Why it is worth a look**: it follows "compute it instead of looking it up" to the end, and annotates every conclusion with its textual basis and its points of uncertainty.

### 3.2 Status wording

**Site status and product status are not equivalent**: a running site does not mean installable software, and running software does not mean the site is up.

|---|---|---|
| Ondra | Stable release | `1.0.3` (tag `1.0.3`): macOS / Windows / Android installers are listed on the Release page; web builds |
| Xael | Live | A stable version (`1.1.0`) exists and is usable |
| Serica | 1.0.0 (M9) | Four targets compile; self-hosting criteria met; six gates PASS; stable release published |

---

## 4. Core Characteristics

### Highlight 1: Three projects on one page, three sources in step

- **Name**: Single-page index.
- **Value**: Solves "to learn what this studio builds you must open three repositories".
- **Implementation**: The homepage cards, Chapter 3 of this document and the GitHub profile README list the same set with consistent status wording.
- **Differentiation**: Most personal pages list released projects only, or scatter the information across repository READMEs.
- **Evidence**: The three lists match item by item; see the status table in 3.2.

### Highlight 2: Zero dependencies, zero build, edit and refresh

- **Name**: No toolchain.
- **Value**: Solves "it stops building after six months without changes".
- **Implementation**: No `node_modules`, no `package.json`, no lockfile. `python3 -m http.server 8000` previews it locally.
- **Differentiation**: Most "minimal sites" still use Vite or Webpack on the grounds that "the template has it anyway".
- **Evidence**: No `package.json` at the repository root; deployment is "push main → EdgeOne Pages auto-publishes".

### Highlight 3: Theme follows the system, no white flash on first frame

- **Name**: Two-frame-locked initial theme.
- **Value**: Solves the white flash when opening the page on a dark system.
- **Implementation**: A synchronous inline script in `<head>` reads `prefers-color-scheme` and writes the result into `<html data-theme>`; it first adds `theme-lock` to suppress transitions, then removes it after two consecutive `requestAnimationFrame` frames once the theme settles.
- **Differentiation**: Common practice sets the theme on `DOMContentLoaded`, or does nothing to prevent the flash.
- **Evidence**: A unified 0.5 s transition rule under `html:not(.theme-lock)`.

### Highlight 4: Card glow follows the pointer without touching the DOM

- **Name**: Pointer glow driven by CSS variables.
- **Value**: Solves "hover effects causing layout thrash".
- **Implementation**: `app.min.js` computes the pointer's coordinates relative to the card and writes them to `--mouse-x` / `--mouse-y`; the card's `::before` paints the glow with `radial-gradient`.
- **Differentiation**: The common approach moves an absolutely positioned element on every `mousemove`, forcing compositing and reflow.
- **Evidence**: `app.min.js` only computes coordinates and writes variables.

### Highlight 5: Both dialog scrolling pitfalls handled

- **Name**: Scrollbar compensation and exit direction.
- **Value**: Solves two mistakes almost every hand-built dialog makes — the page shifting right when it opens, and the panel being "sucked" into a corner when it closes.
- **Implementation**: On open, add `padding-right` before setting `overflow: hidden`; on close, wait for the `opacity` transition to end (with a 500 ms fallback timer) before restoring scrolling, transitioning `opacity` only and never `transform`.
- **Differentiation**: Touching `transform` moves the panel toward the transform origin, which reads as being snapped into place.
- **Evidence**: Under `prefers-reduced-motion` the animation is skipped, and the 500 ms timer is the only path that still closes the dialog.

---

## 5. Design Details and Engineering Trade-offs

**This is the only chapter about the site itself.** It is deliberately compressed — the projects are the point.

### 5.1 Theme: follows the system, manually overridable, not remembered across reloads

Double-clicking 「星玖工作室出品」 flips the theme manually and syncs `<meta name="theme-color">` so the mobile address bar matches.

**Manual state is deliberately not written to `localStorage`.** The default follows the system; every stored switch is one more state to explain. A reload returns to the system preference.

### 5.2 Five page blocks

Top to bottom: greeting, divider, project section, contact entry at the top right, footer. Plus four persistent overlay layers (firework canvas, trail canvas, background particle canvas, bottom decoration).

No router, no virtual DOM; scrolling is native.

### 5.3 Three device bands in the greeting

| Device | Detection | Display |
|---|---|---|
| Phone | Viewport < 768 px | Hi, I'm **Ntars** |
| Tablet | 768–1180 px with touch | Studio mode in landscape, personal mode in portrait |
| Desktop | Everything else | Hi, We're **Ntarstudio** |

Tablet detection additionally requires `ontouchstart in window` or `navigator.maxTouchPoints > 0`, otherwise a large desktop window would be misdetected.

### 5.4 Project cards: configuration-driven

Cards render from the `PROJECTS` array, each entry holding title, description, link and an optional icon. `grid-template-columns: repeat(auto-fill, minmax(240px, 1fr))` with a 16 px gap gives three columns on desktop and one on narrow screens, with no media query.

Changing a project's status is changing one line of data, not a block of HTML — avoiding "changed the card but forgot the metadata" and "cards drifting structurally".

### 5.5 Six scripts rather than one

| File | Responsibility |
|---|---|
| `security.js` | Disables selection/copy/right-click/shortcuts; tamper detection |
| `app.min.js` | Card glow: pointer coordinates → CSS variables |
| `anime.js` | anime.js v2.0.2 (third-party, MIT, unmodified) |
| `firework.js` | Firework particles |
| `trail.js` | Pointer trail |
| `bg.js` | Background particles and links |

Each file does one thing and can be removed alone. The only hard dependency is `firework.js` on `anime.js`, so the load order is fixed: `security → app.min → anime → firework → trail → bg`.

### 5.6 The cache version number is the easiest step to forget

**`CACHE_NAME` is currently `ntarstudio-v13`.** Changing anything in the pre-cache list — including Typed.js from CDN — requires bumping the version, or returning visitors stay on the old cache.

### 5.7 The honest limits of the security measures

`security.js` intercepts selection, copy, cut, right-click, drag, F12 and view-source shortcuts.

**To be clear: these measures only raise the bar for casual copying; they provide no content protection whatsoever.** Front-end code is always visible to visitors.

### 5.8 CSP allowlist

| Directive | Value |
|---|---|
| `default-src` / `script-src` | `'self'`, inline, `https://unpkg.com` |
| `img-src` | `'self'` and `data:` |
| `frame-src` / `object-src` | `'none'` |
| `connect-src` | `'self'` (the page makes no external API requests) |

Plus `nosniff`, `X-Frame-Options: DENY` and `referrer: no-referrer`.

### 5.9 The three-place discipline

When a project's status changes (release, retirement, domain change), these three must be updated together:

1. The `PROJECTS` array in `index.html`;
2. Chapter 3 of this document;
3. The project table in the GitHub profile README `ntars/ntars`.

**Retired projects never return in any form** — not in the page, keywords or structured data.

---

## 6. Technology Stack and Dependencies

### 6.1 Stack

| Layer | Choice |
|---|---|
| Structure | Native HTML5, semantic tags plus `role` supplementation |
| Styling | Native CSS: custom properties + Grid + Flexbox |
| Interaction | Native JavaScript (mostly ES5 syntax) |
| Animation | anime.js v2.0.2, used only for firework particles |
| Fonts | System font stack; no web fonts |
| Offline | Service Worker + Web App Manifest |
| Deployment | EdgeOne Pages |

### 6.2 Third-party components

| Component | Version | Copyright holder | License | How included | Purpose |
|---|---|---|---|---|---|
| anime.js | v2.0.2 | Julian Garnier (2017) | MIT | Whole file embedded | Firework timeline and easing |
| Typed.js | 2.0.16 | Matt Boldt | MIT | unpkg CDN + SW pre-cache | Greeting typing effect |

### 6.3 Explicitly not used

Third-party web fonts · third-party icon libraries · front-end frameworks and UI libraries · analytics and tracking · advertising and comment/support widgets · cookies and local-storage writes · backend APIs and databases.

### 6.4 Indirect dependencies

None. No transitive dependencies exist.

---

## 7. Installation and Deployment

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

No build step; edit and refresh. The Service Worker registers only on `localhost` or HTTPS — `file://` is not supported.

**There is exactly one deployment path**: push `main` → EdgeOne Pages publishes automatically, with `www.ntars.cn` pointing at the site. The repository contains no workflow files.

---

## 8. Quick Start

### 8.1 To read about the projects

Read Chapter 3 above, or visit <https://www.ntars.cn/>.

### 8.2 To run the site locally

1. `git clone https://github.com/ntars/Apex.git`
2. `cd Apex && python3 -m http.server 8000`
3. Open `http://localhost:8000`
4. Double-click 「星玖工作室出品」 to verify theme switching
5. Narrow the window below 768 px to verify the phone-mode copy
6. Click "Contact" at the top right to verify the dialog

---

## 9. Configuration

There is no configuration file. Everything adjustable sits in three places:

| Content | Location | What to change |
|---|---|---|
| Project cards | the `PROJECTS` array in `index.html` | Title, description, link, optional icon |
| Theme colours | `:root` and `[data-theme="dark"]` in `assets/css/base.css` | CSS custom properties |
| Cache version | `CACHE_NAME` in `sw.js` | Must be bumped whenever pre-cached assets change |

---

## 10. API and Module Reference

There is no API. Script responsibilities are in 5.5. Load order is fixed: `security → app.min → anime → firework → trail → bg`.

---

## 11. Repository Layout

```text
Apex/
├── index.html                 # Structure + metadata + four inline scripts
├── manifest.json              # PWA manifest
├── sw.js                      # Service Worker
├── LICENSE                    # Full MIT text
├── THIRD-PARTY.md             # Copyright and third-party statements
├── README.md / README_EN.md
└── assets/
    ├── css/
    │   └── base.css           # The only stylesheet loaded
    ├── js/
    │   ├── security.js
    │   ├── app.min.js
    │   ├── anime.js           # Third-party, MIT
    │   ├── firework.js
    │   ├── trail.js
    │   └── bg.js
    └── img/                   # In-house N+T wordmark and PWA icons
```

---

## 12. Performance

| Metric | Value | Notes |
|---|---|---|
| Build steps | 0 | No bundling, no minification pipeline |
| First-screen external requests | 1 | Typed.js (unpkg CDN, pre-cached) |
| Web fonts | 0 | System font stack |
| Layout reflows | 0 | The glow only writes CSS variables |
| Repeat visits | Served from cache | Service Worker, cache first |

---

## 13. Security and Privacy

| Dimension | Approach |
|---|---|
| Cookies | Not used |
| Local storage | No writes (manual theme state is deliberately not persisted) |
| Analytics | None |
| Third-party requests | Typed.js only (unpkg CDN) |
| CSP | Declared allowlist; `object-src` / `frame-src` set to `'none'` |
| Clickjacking | `X-Frame-Options: DENY` |
| Referrer leakage | `referrer: no-referrer` |

**An honest note on front-end content protection**: `security.js` only raises the bar for casual copying and provides no content protection.

---

## 14. Compatibility

| Environment | Status | Notes |
|---|---|---|
| Modern browsers | ✅ Full | Native CSS custom properties + Grid |
| Legacy browsers | ⚠️ Degraded | Scripts are mostly ES5; the theme does not apply but content remains readable |
| Phone (< 768 px) | ✅ | Full-width single column |
| Tablet (768–1180 px with touch) | ✅ | Dual mode by orientation |
| Desktop (≥ 1180 px) | ✅ | Three-column cards |
| Opened via `file://` | ⚠️ Partial | Service Worker does not register; everything else works |

---

## 15. Known Issues and Limitations

1. **The cache version depends on a human**: forgetting to bump `CACHE_NAME` leaves returning visitors on an old cache, with no error raised anywhere.
2. **Manual theme state is not persisted**: a reload returns to the system preference — by design.
3. **Tap-to-toggle is disabled on tablets**: the mode follows orientation.
4. **Front-end content protection does not work**: `security.js` only raises the bar.
5. **Typed.js comes from a CDN**: if unpkg is unreachable the typing effect fails, though the rest of the content is unaffected.
6. **Planned projects' cards have nothing to download**: the cost of labelling status honestly — and the reason nothing planned is described as built.

---

## 16. Changelog

The changelog lives on the **GitHub Releases** page: <https://github.com/ntars/Apex/releases>

The README describes the site's current state; releases record what changed each time. The two are never mixed.

---

## 17. Roadmap

1. **Automate the cache version**: replace the hand-written `CACHE_NAME` with a build-time asset hash.
2. **Card icons**: mount icons for all three projects once available; all are currently `icon: null`.
3. **Accessibility audit**: `role`, `tabindex` and `aria-*` are present, but a full keyboard walkthrough and screen-reader test have not been done.
4. **Reduce third-party dependencies**: Typed.js is simple enough to replace with roughly 40 lines of native code.
5. **Open Graph preview image**: there is currently no `og:image`.

---

## 18. Contributing

### 18.1 Self-check before changing anything

1. All three cards' titles, descriptions and links match the projects' real status;
2. `description`, `keywords`, `og:*`, JSON-LD and `canonical` stay in sync with the body copy;
3. If any pre-cached asset changed, `CACHE_NAME` has been bumped;
4. Both light and dark themes have been reviewed;
5. No truncation or overflow at phone, tablet and desktop widths;
6. The background does not scroll while the dialog is open, and scroll position does not jump after closing;
7. **A status change is edited in three places** (`PROJECTS` array, Chapter 3 of this document, GitHub profile README).

### 18.2 Release discipline

- Check `CACHE_NAME` after every content change;
- When a project's status changes, update the card, the metadata and the status table together;
- Retired projects must never return to the page, keywords or structured data;
- Confirm licence compatibility before adding a third-party component, and register it in `THIRD-PARTY.md` before committing.

### 18.3 Contact

| Channel | Address |
|---|---|
| Website | <https://www.ntars.cn/> |
| GitHub | <https://github.com/ntars> |
| Profile README | <https://github.com/ntars/ntars> |
| Email | <ntars@qq.com> · <ntarsx@163.com> |

---

## 19. Copyright and License

| Scope | License |
|---|---|
| All code, styles, scripts and docs in this repository (including later changes) | MIT, see [`LICENSE`](LICENSE) |
| Brand names, logo, interface design | All rights reserved, see [`THIRD-PARTY.md`](THIRD-PARTY.md) |

Redistribution must retain `THIRD-PARTY.md`, `LICENSE` and the copyright and licence headers in `assets/js/anime.js`.

**Names and trademarks.** The names and marks 「星玖工作室」, 「Ntarstudio」, 「玄玖灵犀」, 「Xael」, 「NT-Xhex」, 「空谷」, 「Ondra」, 「Wacmin」, 「TapMC」, 「Desop」, 「行简」 and 「Serica」 belong to Ntarstudio. MIT grants copyright permissions only, not trademark rights.

Copyright (c) 2024–2026 Ntarstudio

---

## 20. Third-Party Components and Trademarks

Every third-party component and asset used by this project is disclosed item by item in [THIRD-PARTY.md](THIRD-PARTY.md).

| Component | How included | License | Modification |
|---|---|---|---|
| anime.js v2.0.2 | Whole file embedded | MIT | Unmodified |
| Typed.js 2.0.16 | unpkg CDN | MIT | Unmodified |

**Process for adding a third-party component**: confirm licence compatibility with this project's MIT licence → register it in `THIRD-PARTY.md` (name, version, copyright holder, licence, address, purpose, whether modified) → then commit. Where a licence cannot be confirmed, mark it "unconfirmed" and hold the merge.

---

Ntarstudio · <https://www.ntars.cn/>
---

## Related Files

- Third-party components and asset disclosure: [`THIRD-PARTY.md`](./THIRD-PARTY.md)
- MIT full text: [`LICENSE`](./LICENSE)
- Chinese version: [`README.md`](./README.md)

</details>
