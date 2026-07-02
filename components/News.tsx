import { Fragment } from "react";
import { news } from "../content/news";
import { siteConfig } from "../site.config";
import { Separator } from "@/components/ui/separator";

/** Recent news rows. */
export default function News() {
  const meta = siteConfig.nav.find((n) => n.id === "news");
  return (
    <section id="news" className="scroll-mt-20">
      <div className="mb-5 flex items-center gap-3">
        <span className="font-mono text-xs text-brand">{meta?.num}</span>
        <h2 className="text-2xl font-medium tracking-tight">
          {meta?.label ?? "Recent news"}
        </h2>
      </div>
      <div>
        {news.map((item, i) => (
          <Fragment key={i}>
            {i > 0 && <Separator />}
            <div className="flex flex-col gap-1 py-3 sm:flex-row sm:gap-4">
              <div className="shrink-0 font-mono text-xs text-brand sm:w-24 sm:pt-1">
                {item.date}
              </div>
              <div className="flex-1">{item.text}</div>
            </div>
          </Fragment>
        ))}
      </div>
    </section>
  );
}
