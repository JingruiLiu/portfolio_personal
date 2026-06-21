# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A no-build personal portfolio site: plain HTML, CSS, and one small JS file. There is **no build step, no package manager, no test framework, and no dependencies to install**. The only external resource is Google Fonts (loaded from a CDN in each page's `<head>`).

## Running / previewing

- Simplest: open `index.html` directly in a browser (double-click). It renders identically to the deployed site.
- Optional local server (needed only if you want clean relative paths to resolve exactly as on a host): `python -m http.server` from the repo root, then visit `http://localhost:8000`.

Deployment is a static-file drop (Netlify Drop, GitHub Pages, or Cloudflare Pages) — see `README.md`. No build command, no output directory.

## Code Style & Preferences
- **Language**: All code comments and documentation must be in English
- **HTML/CSS**: Keep the responsive grid structure; test on mobile (320px viewport)

## Architecture

Three project pages share one stylesheet and one script:

- `styles.css` — the entire visual system. All colors, fonts, and layout are driven by CSS custom properties in the `:root` block at the top (design tokens). The aesthetic is a "monitoring console": dark instrument background (`--ink`), cyan vital-signs accent (`--vital`), amber status (`--amber`), mono labels (`--font-mono`). To recolor the whole site, change the `--` variables in `:root`; everything inherits from them.
- `main.js` — three small, self-contained IIFEs, each guarded so failure is silent: (1) mobile nav toggle (`#navToggle` / `#navLinks`), (2) procedurally drawn arterial-pressure hero waveform written into `#tracePath` (decorative; `WIDTH`/`BASE`/`PERIOD` constants must stay in sync with the SVG `viewBox` in `index.html`), (3) footer year stamp into `#year`.
- `index.html` — homepage: nav, hero (with the waveform SVG), instrument-style status readout, "Selected Work" cards linking to project pages, capabilities grid, publications, about, contact.
- `projects/ecmo-automation.html`, `projects/wearable-ecmo.html` — individual project pages sharing the same nav/footer shell and class vocabulary. They live one folder deep, so their internal links and asset references use `../` (`../styles.css`, `../index.html`, `../assets/...`).

Shared structural conventions across pages: `.shell` is the centered max-width container; the nav/footer markup is duplicated per page (no templating — edit each file). Reused class families include `.card`, `.cap`, `.pub`, `.tag`, `.badge`, `.eyebrow`, `.btn`.

## Editing conventions

- Every spot intended to be customized is marked with an inline `<!-- EDIT: ... -->` comment. Search for `EDIT` to find them.
- Placeholder content still ships throughout: literal `Your Name` / `YourName`, `you@example.com`, `yourhandle`, `Your University`, `Your City`, and bracketed `[...]` fields. These are intentional stubs, not bugs — but do not invent factual results to fill them.
- This is content-first work: most changes are HTML copy. JS rarely needs touching. CSS changes should go through the `:root` tokens before adding new rules.
