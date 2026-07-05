import { siteConfig } from "../site.config";

/** Page footer: copyright line + secondary nav. */
export default function Footer() {
  return (
    <footer className="flex flex-wrap items-start justify-between gap-5 border-t border-border pt-6">
      <p className="font-mono text-xs leading-relaxed text-muted-foreground">
        © 2026 {siteConfig.name}. Content licensed under{" "}
        <a
          href="https://creativecommons.org/licenses/by-nc/4.0/"
          target="_blank"
          rel="license noopener noreferrer"
          className="transition-colors hover:text-brand"
        >
          CC BY-NC 4.0
        </a>
        {" "} unless otherwise noted.
      </p>
      {/* <nav className="flex gap-4 font-mono text-xs">
        {siteConfig.nav.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className="text-muted-foreground transition-colors hover:text-brand"
          >
            {item.label}
          </a>
        ))}
      </nav> */}
    </footer>
  );
}
