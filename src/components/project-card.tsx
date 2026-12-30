import Image from "next/image";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import type { Project } from "@/lib/content/schema";

/** A project as a card: a terminal-style cover or an image, the summary, tags and its first link. */
export function ProjectCard({ project, headingLevel = "h3" }: { project: Project; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  const link = project.links[0];

  return (
    <Card id={project.slug} className="w-full gap-0 py-0 [--card-spacing:--spacing(6)]">
      {project.cover ? (
        <div
          aria-hidden
          className="flex h-[198px] flex-col justify-center gap-2 border-b bg-secondary px-6 font-mono text-sm"
        >
          <p>
            <span className="text-primary">$</span> {project.cover.command.replace(/^\$\s*/, "")}
          </p>
          <p className="text-muted-foreground">{project.cover.output}</p>
        </div>
      ) : (
        project.image && (
          <Image
            src={project.image}
            alt=""
            width={640}
            height={360}
            className="h-[198px] w-full border-b object-cover"
            sizes="(min-width: 1024px) 352px, (min-width: 640px) 50vw, 100vw"
          />
        )
      )}
      <CardHeader className="gap-2 pt-6">
        <CardTitle>
          <Heading className="text-xl font-semibold">{project.name}</Heading>
        </CardTitle>
        <CardDescription>{project.summary ?? project.description}</CardDescription>
      </CardHeader>
      {project.tags.length > 0 && (
        <CardContent className="pt-4">
          <ul className="flex flex-wrap gap-1.5" aria-label={`Technologies used in ${project.name}`}>
            {project.tags.slice(0, 3).map((tag) => (
              <Badge key={tag} variant="secondary" render={<li />} className="font-mono">
                {tag}
              </Badge>
            ))}
          </ul>
        </CardContent>
      )}
      {(project.caseStudy ?? link) && (
        <CardFooter className="mt-auto border-t-0 bg-transparent pt-4">
          {project.caseStudy ? (
            <Link href={`/projects/${project.slug}`} className="text-sm text-primary hover:underline">
              Read the case study <span aria-hidden>→</span>
              <span className="sr-only"> for {project.name}</span>
            </Link>
          ) : (
            link && (
              <a href={link.href} className="text-sm text-primary hover:underline">
                {projectLinkLabel(link.label)} <span aria-hidden>→</span>
                <span className="sr-only"> for {project.name}</span>
              </a>
            )
          )}
        </CardFooter>
      )}
    </Card>
  );
}

function projectLinkLabel(label: string) {
  if (label.startsWith("GitHub")) return "View on GitHub";
  if (/commons|library|paper/i.test(label)) return "Read the paper";
  return label;
}
