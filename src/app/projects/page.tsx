import type { Metadata } from "next";

import { ProjectCard } from "@/components/project-card";
import { ProjectFilter } from "@/components/project-filter";
import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { archive, projects } from "@/lib/content";

export const metadata: Metadata = { title: "Projects", alternates: { canonical: "/projects" } };

const categoryLabels = { ai: "AI tooling", web: "Web app", research: "Research" } as const;

const featured = projects.find((project) => project.featured);
const gridProjects = projects.filter((project) => project !== featured && project.category);
const moreLink = projects.find((project) => !project.category && project.tags.length === 0)?.links[0];
const earlier = [...archive].sort((a, b) => (b.year ?? "").localeCompare(a.year ?? ""));

export default function ProjectsPage() {
  return (
    <div className="flex flex-col gap-16 pb-8">
      <header className="flex max-w-2xl flex-col gap-4 pt-6">
        <p className="text-[13px] font-medium tracking-wide text-primary uppercase">Projects</p>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-[40px] sm:leading-12">Things I&apos;ve built</h1>
        <p className="text-lg text-muted-foreground">
          Side projects, research and earlier versions of this site. Most are on GitHub.
        </p>
      </header>

      {featured && (
        <article
          id={featured.slug}
          className="grid overflow-hidden rounded-xl bg-card ring-1 ring-foreground/10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]"
        >
          {featured.cover && (
            <div
              aria-hidden
              className="flex min-h-56 flex-col justify-center gap-2 border-b bg-secondary p-8 font-mono text-sm lg:border-r lg:border-b-0"
            >
              <p>
                <span className="text-primary">$</span> {featured.cover.command.replace(/^\$\s*/, "")}
              </p>
              <p className="text-muted-foreground">{featured.cover.output}</p>
            </div>
          )}
          <div className="flex flex-col gap-4 p-8">
            <p className="text-[13px] font-medium tracking-wide text-primary uppercase">
              Featured{featured.category && ` · ${categoryLabels[featured.category]}`}
            </p>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-[28px]">{featured.name}</h2>
            <p className="text-muted-foreground">{featured.description}</p>
            <ul className="flex flex-wrap gap-1.5" aria-label={`Technologies used in ${featured.name}`}>
              {featured.tags.map((tag) => (
                <Badge key={tag} variant="secondary" render={<li />} className="font-mono">
                  {tag}
                </Badge>
              ))}
            </ul>
            {featured.links[0] && (
              <a
                href={featured.links[0].href}
                className={buttonVariants({ size: "lg", className: "mt-2 h-11 w-fit px-5 text-[15px]" })}
              >
                View on GitHub
              </a>
            )}
          </div>
        </article>
      )}

      <section aria-label="All projects" className="flex flex-col gap-8">
        <ProjectFilter
          items={gridProjects.map((project) => ({
            key: project.slug,
            category: project.category,
            node: <ProjectCard project={project} headingLevel="h2" />,
          }))}
        />
        {moreLink && (
          <a href={moreLink.href} className="text-[15px] font-medium text-primary hover:underline">
            More on GitHub <span aria-hidden>→</span>
          </a>
        )}
      </section>

      <section aria-labelledby="earlier-title" className="flex flex-col gap-6">
        <SectionHeading id="earlier-title" eyebrow="Archive" title="Earlier projects" />
        <ul className="flex flex-col divide-y">
          {earlier.map((item) => (
            <li key={item.href} className="grid gap-1 py-4 sm:grid-cols-[80px_1fr_auto] sm:items-baseline sm:gap-6">
              <span className="font-mono text-sm text-muted-foreground">{item.year ?? "—"}</span>
              <div className="flex flex-col gap-1">
                <a href={item.href} className="font-medium hover:text-primary hover:underline">
                  {item.name}
                </a>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
              <p className="font-mono text-sm text-muted-foreground">{item.tags.slice(0, 3).join(" · ")}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
