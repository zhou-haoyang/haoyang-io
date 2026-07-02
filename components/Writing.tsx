import { writing } from "../content/writing";
import { siteConfig } from "../site.config";
import Placeholder from "./Placeholder";
import { Card, CardContent } from "@/components/ui/card";

/** Writing / blog cards in a two-column grid. */
export default function Writing() {
  const meta = siteConfig.nav.find((n) => n.id === "writing");
  return (
    <section id="writing" className="scroll-mt-20">
      <div className="mb-5 flex items-center gap-3">
        <span className="font-mono text-xs text-brand">{meta?.num}</span>
        <h2 className="text-2xl font-medium tracking-tight">
          {meta?.label ?? "Writing"}
        </h2>
      </div>
      <div className="grid grid-cols-1 gap-5 side:grid-cols-2">
        {writing.map((entry, i) => (
          <a key={i} href={entry.href} className="group block">
            <Card className="gap-0 py-0 pb-4 transition group-hover:ring-primary">
              <Placeholder
                className="aspect-video w-full"
                label="img"
                src={entry.thumb}
              />
              <CardContent className="pt-4">
                <h3 className="font-heading text-lg leading-snug font-medium">
                  {entry.title}
                </h3>
                <p className="mt-1.5 font-mono text-xs text-muted-foreground">
                  {entry.date} · {entry.readingTime}
                </p>
              </CardContent>
            </Card>
          </a>
        ))}
      </div>
    </section>
  );
}
