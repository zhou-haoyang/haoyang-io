import type { NextConfig } from "next";
import { basePath } from "./site.config";

const nextConfig: NextConfig = {
  // Static HTML export for GitHub Pages.
  output: "export",
  // GitHub Pages can't run Next's image optimizer.
  images: { unoptimized: true },
  // Emit per-route folders (foo/index.html) — friendlier for static hosting.
  trailingSlash: true,
  // "" for a user/org page; "/repo-name" for a project page (set in site.config).
  basePath: basePath || undefined,
  assetPrefix: basePath || undefined,
};

export default nextConfig;
