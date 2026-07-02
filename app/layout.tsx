import type { Metadata } from "next";
import { Space_Mono, Geist } from "next/font/google";
import { siteConfig } from "../site.config";
import "./globals.css";
import { cn } from "@/lib/utils";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: `${siteConfig.name} · ${siteConfig.institution}`,
  description: siteConfig.bio,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn("font-sans", geist.variable, spaceMono.variable)}
      style={{ "--brand": siteConfig.accent } as React.CSSProperties}
    >
      <body>{children}</body>
    </html>
  );
}
