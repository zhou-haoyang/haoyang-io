# CLAUDE.md

Guidance for working in this repo.

## What this is

A small academic personal homepage. Next.js 16 (App Router) + React 19 +
Tailwind v4 + **shadcn/ui**, package manager **pnpm**. Hosted on **Vercel**,
which runs Next.js natively: pages are pre-rendered and served from Vercel's
CDN, the `next/image` optimizer is on, and server features (custom `headers()`,
route handlers, ISR) are available if ever needed. The site is still effectively
static — it just isn't a locked-down static export anymore, so prefer static
rendering but you're no longer forced into it.

The visual design started from the **"Mesh field" variant** of
`Personal Site Wireframes.html` but was since **rebuilt on Tailwind utilities +
shadcn/ui** as a deliberate refresh — it no longer matches the wireframe
pixel-for-pixel, and the wireframe is now only loose historical reference. Kept
from the original: the single accent colour, Space Mono labels, the decorative
mesh / node-graph motif, and numbered sections. A dark ("night") mode was later
added on top (see the styling rules below); the accent stays constant across
both themes.

## Commands

```bash
pnpm dev      # http://localhost:3000
pnpm build    # production build (.next)
pnpm lint     # eslint
```

Always run `pnpm build` and `pnpm lint` before considering a change done — the
build catches anything that breaks static generation or types.

## Architecture & conventions

The site is **data-driven**: page content comes from config + content modules,
not from editing components. When asked to change content, edit data; reserve
component edits for layout/behaviour changes.

- `site.config.ts` — single source of truth for identity, `accent` (injected as
  the `--brand` CSS var on `<html>` in `app/layout.tsx`; `--brand` drives
  shadcn's `--primary`/`--ring` and the `text-brand`/`bg-brand` utilities, so
  the whole UI re-themes from this one value), monogram, hero buttons,
  "elsewhere" links, and section `nav`.
- `content/{news,projects,writing}.ts` — typed arrays of page entries.
- `lib/types.ts` — shared TS interfaces for all of the above.
- `components/` — `SiteNav` (the only client component — React-state
  IntersectionObserver scroll-spy + smooth-scroll; renders the sticky desktop
  sidebar **and** a mobile top bar whose hamburger opens a shadcn `Sheet` with
  the same nav), `MeshMotif` (decorative dotted field + node-graph SVG, reading
  `var(--brand)`), section components (`Hero`/`News`/`Projects`/`Writing`/
  `Footer`), and `Placeholder` (a muted image skeleton; renders a `next/image`
  when given a `src`).
- `components/ui/` — shadcn primitives (`button`, `card`, `badge`, `separator`,
  `sheet`). Add more with `pnpm dlx shadcn@latest add <name>`. `lib/utils.ts`
  exports `cn()`; `components.json` is the shadcn config (Tailwind v4, neutral
  base, `@/` aliases).
- `app/page.tsx` composes `SiteNav` + main column (`MeshMotif` + sections),
  laid out entirely with Tailwind utilities.
- `app/globals.css` — Tailwind + shadcn setup, **not** bespoke component CSS:
  the imports (`tailwindcss`, `tw-animate-css`, `shadcn/tailwind.css`), the
  design tokens in `:root`, a single `@theme inline` block (maps tokens to
  utilities, adds `--color-brand` and the `--breakpoint-side: 55rem` cutoff →
  the `side:` variant), the shadcn `@layer base`, and the one bespoke rule kept,
  `.mesh` (the radial-gradient dot field), plus the `.dark` block that overrides
  the neutral tokens for night mode. Style with Tailwind utilities + shadcn
  components in the markup; only add a new scoped CSS rule for an effect that is
  genuinely awkward as utilities (like `.mesh`).

### Styling rules of thumb

- Utilities-first: use Tailwind utilities and the token-backed colours
  (`bg-background`, `text-foreground`, `text-muted-foreground`, `border-border`,
  `text-brand`, `bg-brand`) and shadcn components rather than writing new CSS.
- One accent colour, driven by `--brand` (→ `--primary`/`--ring`); never
  hardcode the red. Re-theme by editing `accent` in `site.config.ts` only.
- `font-mono` (Space Mono) is for labels/dates/nums/tags/venues; the default
  sans is Geist (shadcn).
- Light + dark ("night") mode via **`next-themes`** (`ThemeProvider` in
  `app/layout.tsx`, wrapped by `components/theme-provider.tsx`): it toggles
  `.dark` on `<html>` (default `system`, choice persisted), which the
  `@custom-variant dark` line and the `dark:` classes in `components/ui/*` key
  off. Dark colours live in the `.dark` block in `app/globals.css` and override
  only the **neutral** tokens — `--brand`/`--primary`/`--ring` stay constant
  (the accent is injected inline on `<html>`, which beats any `.dark` rule
  anyway). `components/ThemeToggle.tsx` is the sun/moon switch in `SiteNav`. When
  adding UI, use the token-backed colours so it themes automatically; avoid
  hardcoded neutrals that only read on one background.
- The desktop sidebar hides below the `side:` breakpoint (880px / 55rem) and the
  mobile top-bar + `Sheet` take over; use `side:` for sidebar-vs-mobile layout
  splits. Off-scale spacing uses canonical fractional utilities (`size-1.75`,
  `right-4.5`, `w-57`) or arbitrary values.

## Vercel

- Deployed via Vercel's Git integration (no workflow file): push to `main` →
  production, other branches/PRs → preview deployments. Vercel auto-detects
  Next.js + pnpm; there are no build settings to configure.
- Served at the root of a custom domain (`haoyang.io`), so there's no
  `basePath`. Internal navigation uses hash anchors (`#news`); images go through
  `next/image` / `public/`.
- `app/layout.tsx` sets `metadataBase` to the production origin so OpenGraph /
  canonical URLs resolve — keep it in sync with the attached domain.
- `next.config.ts` is intentionally minimal: it only defines an async
  `headers()` block (site-wide security headers), which is possible because this
  is no longer a static export. Hashed `/_next/static` assets are already served
  immutable by Next/Vercel, so we don't set cache headers ourselves.

## Status / TODO

- Content is editable **placeholders** ("Your Name", ETH Zürich, sample
  entries). Real details not yet filled in.
- Writing entries are link cards (`href`); `WritingEntry.slug` is reserved for
  future Markdown posts — adding posts means wiring a route + setting `slug`,
  with no type/schema change.
