import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import Link from "next/link";

import { AgentTrace } from "@/components/agent-trace";
import { ProjectCard } from "@/components/project-card";
import { SectionHeading } from "@/components/section-heading";
import { Terminal } from "@/components/terminal";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { about, experience, featuredProjects, home, projects, site } from "@/lib/content";
import { experienceYears } from "@/lib/date";
import { fill } from "@/lib/fill";

/** Content text with `{years}` and `{projects}` filled in, cached for a day so pages stay static. */
async function Filled({ text }: { text: string }) {
  "use cache";
  cacheLife("days");
  return <>{fill(text, { years: experienceYears(site.startDate), projects: projects.length })}</>;
}

export const metadata: Metadata = { alternates: { canonical: "/" } };

const linkedIn = about.social.find((link) => link.label === "LinkedIn");

export default function Home() {
  return (
    <div className="flex flex-col gap-24 pb-8">
      <section
        aria-labelledby="hero-title"
        className="grid items-center gap-12 pt-6 lg:grid-cols-[minmax(0,576px)_minmax(0,480px)] lg:justify-between"
      >
        <div className="flex flex-col gap-6">
          <p className="text-[13px] font-medium tracking-wide text-primary uppercase">
            {site.role} · {site.company}
          </p>
          <h1
            id="hero-title"
            className="text-4xl leading-tight font-semibold tracking-tight text-balance sm:text-[56px] sm:leading-[60px]"
          >
            <span className="sr-only">{site.fullName}: </span>
            {home.hero.headline}
          </h1>
          <p className="text-lg text-muted-foreground">
            <Filled text={home.hero.subcopy} />
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/projects" className={buttonVariants({ size: "lg", className: "h-11 px-5 text-[15px]" })}>
              View projects
            </Link>
            {linkedIn && (
              <a
                href={linkedIn.href}
                className={buttonVariants({ variant: "outline", size: "lg", className: "h-11 px-5 text-[15px]" })}
              >
                Get in touch
              </a>
            )}
          </div>
          <p className="flex gap-3 text-sm text-muted-foreground">
            {about.social.map((link, index) => (
              <span key={link.href} className="flex gap-3">
                {index > 0 && <span aria-hidden>·</span>}
                <a href={link.href} className="hover:text-foreground hover:underline">
                  {link.label}
                </a>
              </span>
            ))}
          </p>
        </div>
        <Terminal
          lines={[
            { command: "wlovo.getProfile()", output: `${site.role} at ${site.company}` },
            { command: "wlovo.focus()", output: home.hero.focus },
          ]}
        />
      </section>

      <section aria-label="Highlights">
        <dl className="grid grid-cols-2 gap-x-8 gap-y-10 border-y py-10 lg:grid-cols-4">
          {home.stats.map((stat) => (
            <div key={stat.caption} className="flex flex-col-reverse gap-1">
              <dt className="text-sm text-muted-foreground">{stat.caption}</dt>
              <dd className="text-4xl font-semibold tracking-tight sm:text-[40px]">
                <Filled text={stat.value} />
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="featured-title" className="flex flex-col gap-8">
        <div className="flex items-end justify-between gap-4">
          <SectionHeading id="featured-title" eyebrow="Featured work" title="Projects" />
          <Link href="/projects" className="text-[15px] font-medium text-primary hover:underline">
            All projects <span aria-hidden>→</span>
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      <section id="experience" aria-labelledby="experience-title" className="flex flex-col gap-8">
        <SectionHeading id="experience-title" eyebrow="Experience" title="Where I've worked" />
        <ol className="flex flex-col divide-y">
          {experience.map((job) => (
            <li
              key={`${job.company}-${job.title}`}
              className="grid gap-3 py-8 first:pt-0 sm:grid-cols-[160px_1fr] sm:gap-8"
            >
              <p className="font-mono text-sm text-muted-foreground">{job.period ?? job.date}</p>
              <div className="flex flex-col gap-3">
                <div>
                  <h3 className="text-xl font-semibold">{job.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {job.company} · {job.location}
                  </p>
                </div>
                <ul className="flex list-disc flex-col gap-1.5 pl-5">
                  {(job.highlights ?? job.accomplishments).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                {job.tags.length > 0 && (
                  <ul className="flex flex-wrap gap-1.5 pt-1" aria-label={`Technologies used at ${job.company}`}>
                    {(job.featuredTags ?? job.tags).map((tag) => (
                      <Badge key={tag} variant="secondary" render={<li />} className="font-mono">
                        {tag}
                      </Badge>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>
        <Link href="/resume" className="text-[15px] font-medium text-primary hover:underline">
          Full résumé <span aria-hidden>→</span>
        </Link>
      </section>

      <section
        aria-labelledby="agents-title"
        className="grid gap-10 rounded-xl border bg-card p-6 sm:p-10 lg:grid-cols-[minmax(0,552px)_minmax(0,440px)] lg:justify-between"
      >
        <div className="flex flex-col gap-4">
          <SectionHeading id="agents-title" eyebrow={home.agents.eyebrow} title={home.agents.title} />
          <p className="text-muted-foreground">{home.agents.body}</p>
          <p className="font-mono text-sm text-muted-foreground">
            MCP: <code>/api/mcp</code> · For LLMs:{" "}
            <a href="/llms.txt" className="hover:text-foreground hover:underline">
              /llms.txt
            </a>
          </p>
        </div>
        <AgentTrace
          example={home.agents.exampleRun.map((step) => ({
            ...step,
            description: fill(step.description, { projects: projects.length }),
          }))}
        />
      </section>
    </div>
  );
}
