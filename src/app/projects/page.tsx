import type { Metadata } from "next";
import Image from "next/image";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { archive, projects } from "@/lib/content";

export const metadata: Metadata = { title: "Projects" };

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <h1 className="text-3xl font-semibold tracking-tight">Projects</h1>
      <div className="grid gap-6 sm:grid-cols-2">
        {projects.map((project) => (
          <Card id={project.slug} key={project.slug}>
            {project.image && (
              <Image src={project.image} alt="" width={640} height={360} sizes="(min-width: 640px) 360px, 100vw" />
            )}
            <CardHeader>
              <CardTitle>
                <h2>{project.name}</h2>
              </CardTitle>
              <CardDescription>{project.description}</CardDescription>
            </CardHeader>
            {project.tags.length > 0 && (
              <CardContent>
                <ul className="flex flex-wrap gap-1.5" aria-label={`Technologies used in ${project.name}`}>
                  {project.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" render={<li />} className="font-mono">
                      {tag}
                    </Badge>
                  ))}
                </ul>
              </CardContent>
            )}
            <CardFooter className="mt-auto gap-4">
              {project.links.map((link) => (
                <a key={link.href} href={link.href} className="text-primary underline">
                  {link.label}
                </a>
              ))}
            </CardFooter>
          </Card>
        ))}
      </div>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Earlier projects</h2>
        <ul className="divide-y divide-border">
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
