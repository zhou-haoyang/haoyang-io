import { Fragment } from "react";
import { projects } from "../content/projects";
import { siteConfig } from "../site.config";
import Placeholder from "./Placeholder";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";

/** Projects / publications as figure + metadata rows. */
export default function Projects() {
  const meta = siteConfig.nav.find((n) => n.id === "projects");
  return (
    <section id="projects" className="scroll-mt-20">
      <div className="mb-5 flex items-center gap-3">
        <span className="font-mono text-xs text-brand">{meta?.num}</span>
        <h2 className="text-2xl font-medium tracking-tight">
          {meta?.label ?? "Projects"}
        </h2>
      </div>
      <div className="flex flex-col gap-8">
        {projects.map((project, i) => {
          const venues = Array.isArray(project.venue)
            ? project.venue
            : [project.venue];
          return (
            <article
              key={i}
              className="flex flex-col gap-5 sm:flex-row sm:gap-6"
            >
              <Placeholder
                className="aspect-3/2 w-full shrink-0 rounded-lg sm:w-48 sm:self-start"
                label="teaser fig"
                src={project.figure}
              />
              <div className="min-w-0 flex-1">
                <h3 className="text-xl leading-snug font-medium">
                  {project.title}
                </h3>
                <p className="mt-1.5 font-mono text-xs text-muted-foreground">
                  {project.authors.map((author, j) => (
                    <Fragment key={j}>
                      {j > 0 && ", "}
                      {author.href ? (
                        <a
                          href={author.href}
                          className={cn(
                            "underline-offset-2 transition-colors hover:text-brand hover:underline",
                            author.me && "text-brand",
                          )}
                        >
                          {author.name}
                        </a>
                      ) : author.me ? (
                        <span className="text-brand">{author.name}</span>
                      ) : (
                        author.name
                      )}
                    </Fragment>
                  ))}
                </p>
                <p className="mt-2.5 text-[15px] text-foreground/90">
                  {project.description}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
                  <div className="flex flex-wrap gap-2">
                    {venues.map((venue) => (
                      <Badge
                        key={venue}
                        variant="outline"
                        className="font-mono"
                      >
                        {venue}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-x-4 gap-y-1">
                    {project.links.map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        className="inline-flex items-center gap-0.5 font-mono text-xs text-muted-foreground transition-colors hover:text-brand"
                      >
                        <ArrowUpRight className="size-3.5 text-brand" />
                        {link.label}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
