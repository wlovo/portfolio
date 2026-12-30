import { FileIcon, FolderIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ProjectCard } from "@/components/project-card";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
} from "@/components/ui/code-block";
import { about, projects } from "@/lib/content";
import { fileTree, type TreeNode } from "@/lib/file-tree";

interface Props {
  params: Promise<{ slug: string }>;
}

const studies = projects.filter((project) => project.caseStudy);
const linkedIn = about.social.find((link) => link.label === "LinkedIn");

export function generateStaticParams() {
  return studies.map((project) => ({ slug: project.slug }));
}

function find(slug: string) {
  const project = studies.find((p) => p.slug === slug);
  const study = project?.caseStudy;
  return project && study ? { project, study } : undefined;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const found = find((await params).slug);
  if (!found) return {};
  const { project, study } = found;
  return { title: project.name, description: study.intro, alternates: { canonical: `/projects/${project.slug}` } };
}

/** The project after this one in the grid, so readers can keep going. */
function nextProject(slug: string) {
  const grid = projects.filter((project) => project.category);
  const index = grid.findIndex((project) => project.slug === slug);
  return grid[(index + 1) % grid.length];
}

function Eyebrow({ children, id }: { children: string; id?: string }) {
  return (
    <h2 id={id} className="text-[13px] font-medium tracking-wide text-primary uppercase">
      {children}
    </h2>
  );
}

function Tree({ nodes }: { nodes: TreeNode[] }) {
  return (
    <ul className="flex flex-col gap-1.5 [&_ul]:mt-1.5 [&_ul]:pl-4">
      {nodes.map((node) => (
        <li key={node.path}>
          <span className="flex items-center gap-2">
            {node.children.length > 0 ? (
              <FolderIcon aria-hidden className="size-4 text-muted-foreground" />
            ) : (
              <FileIcon aria-hidden className="size-4 text-muted-foreground" />
            )}
            {node.name}
          </span>
          {node.children.length > 0 && <Tree nodes={node.children} />}
        </li>
      ))}
    </ul>
  );
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const found = find(slug);
  if (!found) notFound();
  const { project, study } = found;
  const repo = project.links[0];
  const next = nextProject(slug);
  const name = project.name.replace(/\s*\(this site\)$/, "");

  return (
    <div className="flex flex-col gap-16 pb-8">
      <header className="flex flex-col gap-6 pt-2">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap gap-2 text-sm text-muted-foreground">
            <li>
              <Link href="/" className="hover:text-foreground hover:underline">
                Home
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li>
              <Link href="/projects" className="hover:text-foreground hover:underline">
                Projects
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li aria-current="page" className="text-foreground">
              {name}
            </li>
          </ol>
        </nav>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex max-w-2xl flex-col gap-4">
            <h1 className="text-4xl font-semibold tracking-tight sm:text-[40px] sm:leading-12">{name}</h1>
            <p className="text-lg text-muted-foreground">{study.intro}</p>
            <ul className="flex flex-wrap gap-1.5" aria-label={`Technologies used in ${name}`}>
              {project.tags.map((tag) => (
                <Badge key={tag} variant="secondary" render={<li />} className="font-mono">
                  {tag}
                </Badge>
              ))}
            </ul>
          </div>
          {repo && (
            <a href={repo.href} className={buttonVariants({ size: "lg", className: "h-11 w-fit px-5 text-[15px]" })}>
              View on GitHub
            </a>
          )}
        </div>
      </header>

      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-16">
        <div className="flex min-w-0 flex-col gap-12">
          <section aria-labelledby="overview-title" className="flex flex-col gap-3">
            <Eyebrow id="overview-title">Overview</Eyebrow>
            <p className="text-lg">{study.overview}</p>
          </section>

          <section aria-labelledby="build-title" className="flex flex-col gap-6">
            <Eyebrow id="build-title">How it&apos;s built</Eyebrow>
            <p className="text-lg">{study.build}</p>
            {(study.files ?? study.code) && (
              <div className="grid overflow-hidden rounded-xl ring-1 ring-foreground/10 md:grid-cols-[220px_minmax(0,1fr)]">
                {study.files && (
                  <div className="border-b bg-card p-4 font-mono text-sm md:border-r md:border-b-0">
                    <h3 className="sr-only">Files</h3>
                    <Tree nodes={fileTree(study.files)} />
                  </div>
                )}
                {study.code && (
                  <CodeBlock className="rounded-none border-0">
                    <CodeBlockHeader className="border-b pb-2.5">
                      <CodeBlockTitle className="font-mono font-normal">{study.code.file}</CodeBlockTitle>
                      <CodeBlockActions>
                        <CodeBlockCopyButton value={study.code.lines.join("\n")} />
                      </CodeBlockActions>
                    </CodeBlockHeader>
                    <CodeBlockContent lineNumbers aria-label={`Excerpt from ${study.code.file}`} className="pt-3">
                      {study.code.lines.map((line, index) => (
                        <CodeBlockLine key={`${String(index)}-${line}`}>{line}</CodeBlockLine>
                      ))}
                    </CodeBlockContent>
                  </CodeBlock>
                )}
              </div>
            )}
            {study.code && (
              <a href={study.code.href} className="w-fit text-[15px] font-medium text-primary hover:underline">
                Read the full file on GitHub <span aria-hidden>→</span>
              </a>
            )}
          </section>

          {study.quality && (
            <section aria-labelledby="quality-title" className="flex flex-col gap-4">
              <Eyebrow id="quality-title">Quality</Eyebrow>
              <p className="text-lg">{study.quality.body}</p>
              <ul className="flex list-disc flex-col gap-1.5 pl-5">
                {study.quality.checks.map((check) => (
                  <li key={check}>{check}</li>
                ))}
              </ul>
            </section>
          )}
        </div>

        <aside aria-label="At a glance">
          <Card className="[--card-spacing:--spacing(6)] lg:sticky lg:top-24">
            <CardHeader>
              <CardTitle>
                <h2 className="text-[13px] font-medium tracking-wide text-primary uppercase">At a glance</h2>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <dl className="flex flex-col gap-4">
                {study.glance.map((fact) => (
                  <div key={fact.label} className="flex flex-col gap-0.5">
                    <dt className="text-sm text-muted-foreground">{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </CardContent>
          </Card>
        </aside>
      </div>

      {next && next.slug !== slug && (
        <section aria-labelledby="next-title" className="flex flex-col gap-6">
          <Eyebrow id="next-title">Next project</Eyebrow>
          <div className="max-w-md">
            <ProjectCard project={next} />
          </div>
        </section>
      )}

      {linkedIn && (
        <p className="text-muted-foreground">
          Questions about {name}?{" "}
          <a href={linkedIn.href} className="text-primary underline underline-offset-4">
            Message me on LinkedIn
          </a>
          .
        </p>
      )}
    </div>
  );
}
