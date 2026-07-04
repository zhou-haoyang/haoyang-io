import type { SiteConfig } from "./lib/types";

/**
 * Single source of truth for the site. Edit these values — everything on the
 * page (metadata, hero, sidebar, footer, accent colour) reads from here.
 *
 * For content lists (news / projects / writing) see `content/*.ts`.
 */
export const siteConfig: SiteConfig = {
  name: "Haoyang Zhou",
  role: "PhD Student",
  institution: "ETH Zürich",
  location: "Zürich, CH",
  tagline: "COMPUTER GRAPHICS · PHYSICAL AI · SIMULATION · COMPUTATIONAL DESIGN",
  bio: "PhD student at ETH Zürich working at the intersection of graphics, physical AI and simulation — building methods that let machines understand and design the physical world.",

  // Warm red-orange (wireframe default). Any CSS colour works; oklch recommended.
  accent: "oklch(0.60 0.19 33)",

  // "" for username.github.io (root). "/repo-name" for a project page.
  basePath: "",

  monogram: "YN",

  hero: [
    { label: "Email", href: "mailto:haoyang.zhou@ai.ethz.ch" },
    { label: "GitHub", href: "https://github.com/zhou-haoyang" },
    { label: "Google Scholar", href: "https://scholar.google.com/citations?user=WS3dffgAAAAJ" },
  ],

  elsewhere: [
    // { label: "email", href: "mailto:you@example.com" },
    // { label: "github", href: "https://github.com/yourname" },
    // { label: "scholar", href: "https://scholar.google.com/" },
  ],

  nav: [
    { id: "intro", num: "01", label: "Intro" },
    { id: "news", num: "02", label: "News" },
    { id: "projects", num: "03", label: "Projects" },
    // { id: "writing", num: "04", label: "Writing" },
  ],
};

/** Convenience re-export used by next.config.ts. */
export const basePath = siteConfig.basePath;

export default siteConfig;
