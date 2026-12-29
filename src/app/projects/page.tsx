import type { Metadata } from "next";
import Image from "next/image";

import { archive, projects } from "@/lib/content";

export const metadata: Metadata = { title: "Projects" };

export default function ProjectsPage() {
  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-semibold tracking-tight">Projects</h1>
      <div className="grid gap-6 sm:grid-cols-2">
        {projects.map((project) => (
          <article
            id={project.slug}
            key={project.slug}
            className="space-y-3 rounded-lg border border-black/10 p-4 dark:border-white/15"
          >
            {project.image && (
              <Image
                src={project.image}
                alt=""
                width={640}
                height={360}
                className="rounded-md"
                sizes="(min-width: 640px) 360px, 100vw"
              />
            )}
            <h2 className="font-medium">{project.name}</h2>
            <p className="text-sm text-muted-foreground">{project.description}</p>
            {project.tags.length > 0 && (
              <p className="font-mono text-xs text-muted-foreground">{project.tags.join(" · ")}</p>
            )}
            <p className="flex gap-4 text-sm">
              {project.links.map((link) => (
                <a key={link.href} href={link.href} className="text-primary underline">
                  {link.label}
                </a>
              ))}
            </p>
          </article>
        ))}
      </div>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Earlier projects</h2>
        <ul className="divide-y divide-black/10 dark:divide-white/10">
          {archive.map((item) => (
            <li key={item.href} className="flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:gap-4">
              <span className="w-12 shrink-0 font-mono text-xs text-muted-foreground">{item.year ?? ""}</span>
              <div className="space-y-1">
                <a href={item.href} className="font-medium hover:underline">
                  {item.name}
                </a>
                <p className="text-sm text-muted-foreground">{item.description}</p>
                <p className="font-mono text-xs text-muted-foreground">{item.tags.join(" · ")}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
