import { cacheLife } from "next/cache";

import { Command, Terminal } from "@/components/terminal";
import { Badge } from "@/components/ui/badge";
import { experience, site, skills } from "@/lib/content";
import { experienceDuration } from "@/lib/date";

async function YearsOfExperience() {
  "use cache";
  cacheLife("days");
  return <>{experienceDuration(site.startDate)}</>;
}

export default function Home() {
  return (
    <div className="space-y-12">
      <section className="space-y-6">
        <h1 className="text-4xl font-semibold tracking-tight">{site.fullName}</h1>
        <Terminal>
          <Command command="wlovo.getProfile()">
            {site.role} at {site.company}, <YearsOfExperience /> in the industry
          </Command>
          <Command command="wlovo.getAgentAccess()">WebMCP tools on every page · MCP server at /api/mcp</Command>
        </Terminal>
      </section>

      <section className="space-y-6">
        <h2 className="text-xl font-semibold">Experience</h2>
        {experience.map((job) => (
          <article key={`${job.company}-${job.title}`} className="space-y-2">
            <h3 className="font-medium">
              {job.title} · {job.company}
            </h3>
            <p className="text-sm text-muted-foreground">
              {job.location} · {job.date}
            </p>
            <ul className="list-disc space-y-1 pl-5 text-sm">
              {job.accomplishments.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            {job.tags.length > 0 && (
              <ul className="flex flex-wrap gap-1.5 pt-1" aria-label={`Technologies used at ${job.company}`}>
                {job.tags.map((tag) => (
                  <Badge key={tag} variant="secondary" render={<li />} className="font-mono">
                    {tag}
                  </Badge>
                ))}
              </ul>
            )}
          </article>
        ))}
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Skills</h2>
        <ul className="flex flex-wrap gap-2 text-sm">
          {skills.map((skill) => (
            <Badge key={skill} variant="outline" render={<li />} className="h-7 px-3 text-sm">
              {skill}
            </Badge>
          ))}
        </ul>
      </section>
    </div>
  );
}
