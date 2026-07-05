import type { Metadata } from "next";
import { Space_Mono, Geist } from "next/font/google";
import { siteConfig } from "../site.config";
import "./globals.css";
import { cn } from "@/lib/utils";
import { ThemeProvider } from "@/components/theme-provider";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const title = `${siteConfig.name} · ${siteConfig.institution}`;

export const metadata: Metadata = {
  // Canonical origin so OpenGraph/Twitter/canonical URLs resolve absolutely.
  metadataBase: new URL("https://haoyang.io"),
  title,
  description: siteConfig.bio,
  openGraph: {
    type: "website",
    url: "/",
    siteName: siteConfig.name,
    title,
    description: siteConfig.bio,
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title,
    description: siteConfig.bio,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("font-sans", geist.variable, spaceMono.variable)}
      style={{ "--brand": siteConfig.accent } as React.CSSProperties}
    >
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
