import { news } from "../content/news";
import { siteConfig } from "../site.config";

/** Recent news rows. */
export default function News() {
  const meta = siteConfig.nav.find((n) => n.id === "news");
  return (
    <section className="sec" id="news">
      <div className="sec-head">
        <span className="sec-num">{meta?.num}</span>
        <h2>{meta?.label ?? "Recent news"}</h2>
      </div>
      <div className="news">
        {news.map((item, i) => (
          <div className="row" key={i}>
            <div className="date">{item.date}</div>
            <div className="txt real">{item.text}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
