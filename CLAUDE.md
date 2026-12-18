# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

The Wavantis studio website: a dependency-free static site (plain HTML, CSS, vanilla JS) published by GitHub Pages at `https://wavantis.github.io/` straight from the repository root. There is no build step, package manager, linter, or test suite — the files in the repo are what is served.

## Local preview

```
python -m http.server 8000
```

Run from the repository root and open `http://localhost:8000`. An HTTP server is required (not `file://`) because everything is loaded with `fetch`, and it must serve the repo root as `/` because `i18n.js` fetches locale files by the absolute path `/locales/<lang>.json`.

## Architecture

Pages are thin HTML shells; content is rendered client-side from JSON.

- **`i18n.js`** — loaded first (with `defer`) on every page. Resolves the language (localStorage key `wavantis-language`, supported `id`/`en`, default `id`), fetches `locales/<lang>.json`, applies translations to the static markup, and exposes the result as `window.wavantisI18n` plus the promise `window.wavantisLanguageReady`. The page scripts `await` that promise before rendering, so it resolves to `null` (not a rejection) if the locale fails to load. Switching language writes localStorage and reloads the page; there is no in-place re-render.
- **`script.js`** — home page only. Reads `projects/manifest.json` (ordered list of slugs), fetches each `projects/<slug>/project.json`, and renders cards for those with `featured !== false` into `#project-grid`. Manifest order is display order.
- **`projects/detail.js`** — shared renderer for every project detail page. Reads the JSON path from `data-project` on `#project-detail` (always `project.json`, relative to the project folder) and builds the whole page body.
- **`projects/<slug>/index.html`** — a copy of `projects/_template/index.html`. It holds only head metadata and the shell; layout changes belong in `detail.js` and `styles.css`, and shell changes must be repeated in the template and every existing project folder.
- **`styles.css`** — single stylesheet for both the home page and detail pages.

### Translation conventions

- Static markup uses `data-i18n="dot.key"` (text content), `data-i18n-attr="attribute|dot.key"`, and `data-i18n-list="dot.key"` (pipe-separated values expanded into `<li>`s). The Indonesian text written in the HTML is only the pre-JS fallback; the real strings live in `locales/id.json` and `locales/en.json`, which must be kept in sync key-for-key. A missing key renders as the key itself.
- `data-i18n` replaces the element's text but preserves a direct child `.heading-period` span (the decorative trailing period on headings).
- Project text is resolved by `i18n.project(project, key)`: `translations[<lang>]` → `translations.en` → the flat top-level field. Stable, untranslated fields (`slug`, `technologies`, `image`, `screenshots`, `featured`, `year`, link URLs, flags) stay at the top level.
- `i18n.js` sets `document.title` and the description/OG meta tags from `metadata.*` on every page; `detail.js` then overrides them from the project data.

### Path conventions

`image` and screenshot `src` values in `project.json` are relative to the project's own folder. `detail.js` uses them as-is; `script.js` prefixes them with `projects/<slug>/` for the home page.

## Adding or editing projects

`projects/README.md` is the authoritative guide (field list, category/status wording, steps). In short: create `projects/<slug>/` from `_template/index.html`, add `project.json` and a cover, add the slug to `manifest.json`, and update the copied page's title, description, Open Graph text, and canonical URL.

## Content rules

- The site must not represent an invented team or company scale; keep copy factual about what Wavantis is and has built.
- Only publish project information and media that is authorized to share. Projects flagged `professional` or `isPrivate` automatically get a confidentiality note.
- Never present placeholder artwork as a real screenshot; real screenshots go in the project's `screenshots/` folder with meaningful alt text.
