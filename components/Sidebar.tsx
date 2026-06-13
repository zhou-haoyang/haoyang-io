"use client";

import { useEffect } from "react";
import { siteConfig } from "../site.config";

/** Pixels of headroom kept above a section when smooth-scrolling to it. */
const SCROLL_OFFSET = 24;

/**
 * Right-hand sticky sidebar: logo mark, numbered nav with scroll-spy, and
 * "elsewhere" links. Client component for the IntersectionObserver + smooth
 * scroll behaviour (ported from the wireframe).
 */
export default function Sidebar() {
  useEffect(() => {
    const links = Array.from(
      document.querySelectorAll<HTMLAnchorElement>("nav.navlist a"),
    );
    const map = new Map<string, HTMLAnchorElement>();
    links.forEach((l) => {
      const id = l.getAttribute("href")?.slice(1);
      if (id) map.set(id, l);
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            links.forEach((l) => l.classList.remove("active"));
            map.get(entry.target.id)?.classList.add("active");
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );

    const sections = document.querySelectorAll("section.sec");
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const onNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    const top = el.getBoundingClientRect().top + window.scrollY - SCROLL_OFFSET;
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <aside className="side">
      <a className="mono" href="#intro" onClick={(e) => onNavClick(e, "intro")}>
        <span className="mark">{siteConfig.monogram}</span>
        <span className="role">
          {siteConfig.role}
          <br />
          {siteConfig.institution}
        </span>
      </a>

      <nav className="navlist">
        {siteConfig.nav.map((item, i) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={i === 0 ? "active" : undefined}
            onClick={(e) => onNavClick(e, item.id)}
          >
            <span className="dot" />
            <span className="num">{item.num}</span> {item.label}
          </a>
        ))}
      </nav>

      <div className="mini">
        <div className="lab">ELSEWHERE</div>
        <div className="links">
          {siteConfig.elsewhere.map((link) => (
            <a key={link.label} className="minilink" href={link.href}>
              ↳ {link.label}
            </a>
          ))}
        </div>
      </div>
    </aside>
  );
}
