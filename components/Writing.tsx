import { writing } from "../content/writing";
import { siteConfig } from "../site.config";
import Placeholder from "./Placeholder";

/** Writing / blog cards in a two-column grid. */
export default function Writing() {
  const meta = siteConfig.nav.find((n) => n.id === "writing");
  return (
    <section className="sec" id="writing">
      <div className="sec-head">
        <span className="sec-num">{meta?.num}</span>
        <h2>{meta?.label ?? "Writing"}</h2>
      </div>
      <div className="blog">
        {writing.map((entry, i) => (
          <a className="card" key={i} href={entry.href}>
            <Placeholder className="thumb" label="img" src={entry.thumb} />
            <div className="body">
              <div className="ctitle">{entry.title}</div>
              <div className="cdate">
                {entry.date} · {entry.readingTime}
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
