import { siteConfig } from "../site.config";
import Placeholder from "./Placeholder";
import { Button } from "@/components/ui/button";
import {
  Mail,
  Code,
  GraduationCap,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";

/** Pick a contact icon from the link label, falling back to a generic arrow. */
function iconFor(label: string): LucideIcon {
  const l = label.toLowerCase();
  if (l.includes("email") || l.includes("mail")) return Mail;
  if (l.includes("github") || l.includes("code")) return Code;
  if (l.includes("scholar")) return GraduationCap;
  return ArrowUpRight;
}

/** Intro section: photo, name, tagline, bio, and contact buttons. */
export default function Hero() {
  return (
    <section id="intro" className="scroll-mt-20">
      <div className="flex flex-col gap-6 sm:flex-row sm:gap-7">
        <Placeholder
          className="aspect-square w-32 shrink-0 rounded-lg sm:self-start sm:aspect-3/4"
          label="photo"
          src="/photo.png"
          alt={siteConfig.name}
          sizes="128px"
        />
        <div className="min-w-0 flex-1">
          <h1 className="text-4xl leading-[1.05] font-medium tracking-tight">
            {siteConfig.name}
          </h1>
          <p className="mt-2 font-mono text-xs tracking-wide text-muted-foreground">
            {siteConfig.tagline}
          </p>
          <p className="mt-4 max-w-prose text-foreground/90">{siteConfig.bio}</p>
          <div className="mt-5 flex flex-wrap gap-2.5">
            {siteConfig.hero.map((link) => {
              const Icon = iconFor(link.label);
              return (
                <Button
                  key={link.label}
                  asChild
                  variant="outline"
                  size="lg"
                  className="px-4"
                >
                  <a href={link.href}>
                    <Icon />
                    {link.label}
                  </a>
                </Button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
