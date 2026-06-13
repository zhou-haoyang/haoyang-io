import { siteConfig } from "../site.config";

/** Page footer: copyright line + secondary nav. */
export default function Footer() {
  return (
    <footer className="foot">
      <div className="copy">
        © 2026 {siteConfig.name} · {siteConfig.institution} · {siteConfig.location}
      </div>
      <div className="fnav">
        {siteConfig.nav.map((item) => (
          <a key={item.id} href={`#${item.id}`}>
            {item.label}
          </a>
        ))}
      </div>
    </footer>
  );
}
