// Shared content types. Edit the data in `content/*.ts` and `site.config.ts`.

/** A link rendered as a small icon + label (used in hero buttons & "elsewhere"). */
export interface SocialLink {
  label: string;
  href: string;
}

/** One entry in the sidebar / footer navigation. */
export interface NavItem {
  /** Matches the section element id, e.g. "news". */
  id: string;
  /** Two-digit ordinal shown in mono, e.g. "02". */
  num: string;
  label: string;
}

/** A single dated news line. */
export interface NewsItem {
  /** Short date label, e.g. "May 2026". */
  date: string;
  /** Plain text; rendered as-is. */
  text: string;
}

/** One author in a project byline. */
export interface Author {
  name: string;
  /** Highlight this author (i.e. you) in the accent colour. */
  me?: boolean;
  /** Optional link for the author (e.g. their homepage). */
  href?: string;
}

/** An outbound link on a project (project page, paper, arXiv, code, video…). */
export interface ProjectLink {
  label: string;
  href: string;
}

/** A research project / publication row. */
export interface Project {
  title: string;
  authors: Author[];
  /**
   * Venue badge(s), e.g. "SIGGRAPH 2026", "Preprint", or a list rendered as
   * one badge each, e.g. ["SIGGRAPH 2026", "ToG"].
   */
  venue: string | string[];
  /** One or two sentence summary. */
  description: string;
  links: ProjectLink[];
  /** Path to a teaser figure under /public; omit to show a placeholder box. */
  figure?: string;
}

/** A writing / blog card. */
export interface WritingEntry {
  title: string;
  /** Short date label, e.g. "MAR 2026". */
  date: string;
  /** e.g. "6 min". */
  readingTime: string;
  /** Where the card links to. External URL or (future) internal post path. */
  href: string;
  /** Path to a thumbnail under /public; omit to show a placeholder box. */
  thumb?: string;
  /**
   * Reserved for future Markdown posts: when posts are added, set a slug here
   * and point `href` at the generated page. Not used by the current build.
   */
  slug?: string;
}

/** Whole-site configuration. */
export interface SiteConfig {
  name: string;
  /** Short role line shown under the logo mark, e.g. "PhD Student". */
  role: string;
  institution: string;
  location: string;
  /** Uppercase keyword line under the name, e.g. "GRAPHICS · SIMULATION". */
  tagline: string;
  /** Intro paragraph in the hero. */
  bio: string;
  /** Accent colour as a CSS colour string (oklch recommended). */
  accent: string;
  /**
   * Base path the site is served from. "" for a user/org page
   * (username.github.io); "/repo-name" for a project page.
   */
  basePath: string;
  /** Two-letter monogram for the logo mark. */
  monogram: string;
  /** Buttons shown in the hero. */
  hero: SocialLink[];
  /** "Elsewhere" links in the sidebar. */
  elsewhere: SocialLink[];
  /** Sidebar / footer navigation. */
  nav: NavItem[];
}
