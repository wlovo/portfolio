import type { Metadata } from "next";
import Image from "next/image";

import { projects } from "@/lib/content";

export const metadata: Metadata = { title: "Projects" };

export default function ProjectsPage() {
  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-semibold tracking-tight">Projects</h1>
      <div className="grid gap-6 sm:grid-cols-2">
        {projects.map((project) => (
          <article id={project.slug} key={project.slug} className="space-y-3 rounded-lg border border-black/10 p-4 dark:border-white/15">
            {project.image && (
              <Image src={project.image} alt="" width={640} height={360} className="rounded-md" sizes="(min-width: 640px) 360px, 100vw" />
            )}
            <h2 className="font-medium">{project.name}</h2>
            <p className="text-sm text-muted">{project.description}</p>
            {project.tags.length > 0 && <p className="font-mono text-xs text-muted">{project.tags.join(" · ")}</p>}
            <p className="flex gap-4 text-sm">
              {project.links.map((link) => (
                <a key={link.href} href={link.href} className="text-accent underline">
                  {link.label}
                </a>
              ))}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
