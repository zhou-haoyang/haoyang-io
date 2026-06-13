# CLAUDE.md

Guidance for working in this repo.

## What this is

A small, statically-generated academic personal homepage. Next.js 16 (App
Router) + React 19 + Tailwind v4, package manager **pnpm**. Output is a static
export (`output: "export"`) hosted on **GitHub Pages** — there is no server
runtime; nothing may use server-only features (no API routes, no dynamic
`fetch` at request time, no `next/image` optimizer — `images.unoptimized` is
set).

The visual design is the **"Mesh field" variant with sketch off** from
`Personal Site Wireframes.html` (the wireframe is a multi-variant mockup kept
for reference; only that one variant is implemented). The wireframe's
explorer/variant-switcher chrome is NOT part of the site.

## Commands

```bash
pnpm dev      # http://localhost:3000
pnpm build    # static export → ./out
pnpm lint     # eslint
```

Always run `pnpm build` and `pnpm lint` before considering a change done — the
export step catches anything that breaks static generation.

## Architecture & conventions

The site is **data-driven**: page content comes from config + content modules,
not from editing components. When asked to change content, edit data; reserve
component edits for layout/behaviour changes.

- `site.config.ts` — single source of truth for identity, `accent` (injected as
  the `--accent` CSS var on `<html>` in `app/layout.tsx`), `basePath`, monogram,
  hero buttons, "elsewhere" links, and section `nav`. Also exports `basePath`,
  which `next.config.ts` imports.
- `content/{news,projects,writing}.ts` — typed arrays of page entries.
- `lib/types.ts` — shared TS interfaces for all of the above.
- `components/` — `Sidebar` (the only client component — IntersectionObserver
  scroll-spy + smooth-scroll), `MeshMotif` (decorative dotted field + node-graph
  SVG), section components (`Hero`/`News`/`Projects`/`Writing`/`Footer`), and
  `Placeholder` (the wireframe X-box; renders a `next/image` when given a `src`).
- `app/page.tsx` composes `Sidebar` + main column (`MeshMotif` + sections).
- `app/globals.css` — the wireframe's styles ported verbatim, but **only** the
  resolved sketch-off + variant-B rules. Class names match the wireframe
  (`.shell`, `.side`, `.navlist`, `.sec`, `.hero`, `.prow`, `.blog`, `.ph`,
  `.motif .mesh`, `.nodes`, …). Tailwind is imported for utility use, but the
  bespoke layout/motif styling is plain CSS keyed off these classes and the CSS
  tokens (`--paper`, `--ink`, `--line`, `--accent`, `--font-mono`, …). Keep new
  styling consistent with this token + class approach rather than scattering
  Tailwind utilities through the markup.

### Styling rules of thumb

- One accent colour, driven by `--accent`; don't hardcode the red elsewhere.
- Mono font (`--font-mono`, Space Mono) is for labels/dates/nums/tags; UI font
  is Helvetica Neue/Arial. Light theme only — there is no dark mode.
- Sidebar hides below 880px (per the wireframe).

## GitHub Pages

- `basePath` in `site.config.ts`: `""` for `username.github.io`; `"/repo-name"`
  for a project page. `next.config.ts` derives `basePath`/`assetPrefix` from it.
  Internal navigation uses hash anchors (`#news`), so it's basePath-agnostic;
  images go through `next/image`/`public/` so they respect `basePath`.
- `public/.nojekyll` must stay (lets Pages serve `_next/`).
- `.github/workflows/deploy.yml` builds and deploys `./out` on push to `main`.

## Status / TODO

- Content is editable **placeholders** ("Your Name", ETH Zürich, sample
  entries). Real details not yet filled in.
- Writing entries are link cards (`href`); `WritingEntry.slug` is reserved for
  future Markdown posts — adding posts means wiring a route + setting `slug`,
  with no type/schema change.
