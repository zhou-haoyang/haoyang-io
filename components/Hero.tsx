import { siteConfig } from "../site.config";
import Placeholder from "./Placeholder";

/** Intro section: photo, name, tagline, bio, and contact buttons. */
export default function Hero() {
  return (
    <section className="sec" id="intro">
      <div className="hero">
        <Placeholder className="photo" label="photo" />
        <div className="htext">
          <h1>{siteConfig.name}</h1>
          <div className="tag">{siteConfig.tagline}</div>
          <div className="bio">
            <div className="real">{siteConfig.bio}</div>
          </div>
          <div className="btnrow">
            {siteConfig.hero.map((link) => (
              <a className="btn" key={link.label} href={link.href}>
                <span className="gl" />
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
