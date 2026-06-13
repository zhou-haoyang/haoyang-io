import { Fragment } from "react";
import { projects } from "../content/projects";
import { siteConfig } from "../site.config";
import Placeholder from "./Placeholder";

/** Projects / publications as figure + metadata rows. */
export default function Projects() {
  const meta = siteConfig.nav.find((n) => n.id === "projects");
  return (
    <section className="sec" id="projects">
      <div className="sec-head">
        <span className="sec-num">{meta?.num}</span>
        <h2>{meta?.label ?? "Projects"}</h2>
      </div>
      <div className="proj">
        {projects.map((project, i) => (
          <div className="prow" key={i}>
            <Placeholder className="fig" label="teaser fig" src={project.figure} />
            <div className="pmeta">
              <div className="ptitle">{project.title}</div>
              <div className="authors">
                {project.authors.map((author, j) => (
                  <Fragment key={j}>
                    {j > 0 && ", "}
                    {author.me ? <em>{author.name}</em> : author.name}
                  </Fragment>
                ))}
              </div>
              <div className="lines">
                <div className="real">{project.description}</div>
              </div>
              <div className="pfoot">
                <span className="venue">{project.venue}</span>
                <div className="plinks">
                  {project.links.map((link) => (
                    <a className="plink" key={link.label} href={link.href}>
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
