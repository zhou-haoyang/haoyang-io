"use client";

import ThemeToggle from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { Menu } from "lucide-react";
import { useEffect, useState } from "react";
import { siteConfig } from "../site.config";

/** Pixels of headroom kept above a section when smooth-scrolling to it. */
const SCROLL_OFFSET = 24;

/**
 * Site navigation: a sticky desktop sidebar (logo, numbered nav with
 * scroll-spy, "elsewhere" links) plus a mobile top bar whose hamburger opens
 * the same nav in a Sheet. Active-section tracking lives in React state, shared
 * by both layouts.
 */
export default function SiteNav() {
  const [active, setActive] = useState<string>(siteConfig.nav[0]?.id ?? "");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const sections = siteConfig.nav
      .map((n) => document.getElementById(n.id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const onNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    setActive(id);
    setOpen(false);
    const top = el.getBoundingClientRect().top + window.scrollY - SCROLL_OFFSET;
    window.scrollTo({ top, behavior: "smooth" });
  };

  const logo = (
    <a
      href="#intro"
      onClick={(e) => onNavClick(e, "intro")}
      className="group flex items-center gap-2.5 no-underline"
    >
      <span className="grid size-8 place-items-center rounded-md border border-border font-mono text-[13px] font-bold transition-colors group-hover:border-brand group-hover:bg-brand group-hover:text-brand-foreground">
        {siteConfig.monogram}
      </span>
      <span className="font-mono text-[10px] leading-tight text-muted-foreground">
        {siteConfig.role}
        <br />
        {siteConfig.institution}
      </span>
    </a>
  );

  const navLinks = (
    <nav className="flex flex-col gap-1">
      {siteConfig.nav.map((item) => {
        const isActive = active === item.id;
        return (
          <a
            key={item.id}
            href={`#${item.id}`}
            onClick={(e) => onNavClick(e, item.id)}
            className={cn(
              "flex items-center gap-2.5 rounded-md px-2 py-1.5 text-[17px] no-underline transition-colors hover:bg-muted",
              isActive ? "text-brand" : "text-foreground",
            )}
          >
            <span
              className={cn(
                "size-1.75 shrink-0 rotate-45",
                isActive ? "bg-brand" : "bg-muted-foreground/40",
              )}
            />
            <span className="font-mono text-[11px] text-muted-foreground">
              {item.num}
            </span>
            {item.label}
          </a>
        );
      })}
    </nav>
  );

  const elsewhere = (
    <div className="flex flex-col gap-2">
      <p className="font-mono text-[10px] tracking-widest text-muted-foreground">
        ELSEWHERE
      </p>
      <div className="flex flex-col gap-1.5">
        {siteConfig.elsewhere.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="font-mono text-xs text-foreground/80 no-underline transition-colors hover:text-brand"
          >
            ↳ {link.label}
          </a>
        ))}
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile top bar */}
      <header className="sticky top-0 z-30 flex w-full items-center justify-between border-b border-border bg-background/80 px-6 py-3 backdrop-blur side:hidden">
        {/* {logo} */}
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" aria-label="Open navigation">
              <Menu />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-72 gap-0">
            <SheetHeader>
              <SheetTitle className="font-mono text-xs tracking-widest">
                NAVIGATION
              </SheetTitle>
              <SheetDescription className="sr-only">
                Jump to a section of the page.
              </SheetDescription>
            </SheetHeader>
            <div className="px-4">{navLinks}</div>
            {/* <div className="mt-auto p-4">{elsewhere}</div> */}
          </SheetContent>
        </Sheet>
        <ThemeToggle />
      </header>

      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-screen w-57 shrink-0 flex-col gap-6 border-l border-border px-6 pt-9 pb-6 side:flex">
        {/* {logo} */}
        {navLinks}
        {/* <div className="mt-auto">{elsewhere}</div> */}
        <div className="mt-auto -ml-2">
          <ThemeToggle />
        </div>
      </aside>
    </>
  );
}
