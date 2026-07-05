# Personal Website

A small academic homepage built with Next.js 16 (App Router) and Tailwind v4,
hosted on Vercel.

## Develop

```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm build    # production build
```

## Configure

Almost everything is data-driven — no component edits needed for normal updates.

- **`site.config.ts`** — your name, role, institution, tagline, bio, accent
  colour, monogram, hero buttons, "elsewhere" links, and the section nav.
- **`content/news.ts`** — dated news lines.
- **`content/projects.ts`** — projects/publications (title, authors, venue,
  description, links, optional teaser `figure`). Mark yourself with `me: true`
  to highlight your name in the accent colour.
- **`content/writing.ts`** — writing cards (title, date, reading time, `href`,
  optional `thumb`).

Drop images in `public/` and reference them by path, e.g. `figure: "/teaser.png"`.

### Accent colour

Set `accent` in `site.config.ts` to any CSS colour (oklch recommended). It is
injected as the `--accent` CSS variable and used throughout.

## Deploy to Vercel

1. Import the repo in the [Vercel dashboard](https://vercel.com/new). It
   auto-detects Next.js and pnpm (from `pnpm-lock.yaml`) — no build settings to
   configure.
2. Every push to `main` deploys to production; pull requests and other branches
   get their own preview deployments automatically.
3. Under **Project → Settings → Domains**, attach your custom domain (this site
   uses `haoyang.io`) and add the DNS records Vercel shows. Keep it in sync with
   `metadataBase` in `app/layout.tsx`.

Vercel runs Next.js natively, so the image optimizer, security/cache headers
(`next.config.ts`), and any future server features work out of the box.

## Add writing posts later

`content/writing.ts` entries currently link out via `href`. To add real
Markdown posts, give an entry a `slug`, author the post, add a route that
renders it, and point `href` at the generated page — the content schema already
reserves the `slug` field, so no breaking change is needed.
