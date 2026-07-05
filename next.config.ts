import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Deployed on Vercel, which runs Next natively — no static export, no
  // basePath, and the image optimizer is on. Static pages are still
  // pre-rendered and served from Vercel's CDN. (Next/Vercel already serve
  // hashed `/_next/static` assets as immutable, so we only add security
  // headers here.)
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          // Force HTTPS for two years, including subdomains; eligible for preload.
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          // Don't let browsers MIME-sniff responses away from the declared type.
          { key: "X-Content-Type-Options", value: "nosniff" },
          // Send only the origin on cross-origin navigations.
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          // Opt out of powerful features this static site never uses.
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
