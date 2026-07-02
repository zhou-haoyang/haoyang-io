import { siteConfig } from "../site.config";

/** Page footer: copyright line + secondary nav. */
export default function Footer() {
  return (
    <footer className="flex flex-wrap items-start justify-between gap-5 border-t border-border pt-6">
      <p className="font-mono text-xs text-muted-foreground">
        © 2026 {siteConfig.name} · {siteConfig.institution} · {siteConfig.location}
      </p>
      <nav className="flex gap-4 font-mono text-xs">
        {siteConfig.nav.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className="text-muted-foreground transition-colors hover:text-brand"
          >
            {item.label}
          </a>
        ))}
      </nav>
    </footer>
  );
}
