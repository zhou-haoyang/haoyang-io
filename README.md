# Personal Website

A small, statically-generated academic homepage built with Next.js 16 (App
Router) and Tailwind v4, designed to be hosted on GitHub Pages. The design is
the "Mesh field" variant from `Personal Site Wireframes.html`.

## Develop

```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm build    # static export → ./out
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

## Deploy to GitHub Pages

1. Set `basePath` in `site.config.ts`:
   - `""` for a user/org page served at `username.github.io`.
   - `"/repo-name"` for a project page served at `username.github.io/repo-name`.
2. Push to GitHub, then under **Settings → Pages → Build and deployment** set
   the source to **GitHub Actions**.
3. The included workflow (`.github/workflows/deploy.yml`) builds and deploys on
   every push to `main`. Or build locally (`pnpm build`) and publish `./out`
   yourself.

The `public/.nojekyll` file ensures GitHub Pages serves Next's `_next/` assets.

## Add writing posts later

`content/writing.ts` entries currently link out via `href`. To add real
Markdown posts, give an entry a `slug`, author the post, add a route that
renders it, and point `href` at the generated page — the content schema already
reserves the `slug` field, so no breaking change is needed.
