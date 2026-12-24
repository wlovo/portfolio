import { cacheLife } from "next/cache";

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
      <section className="space-y-3">
        <h1 className="text-4xl font-semibold tracking-tight">{site.fullName}</h1>
        <p className="text-lg text-muted">
          {site.role} at {site.company}, with <YearsOfExperience /> of professional experience.
        </p>
      </section>

      <section className="space-y-6">
        <h2 className="text-xl font-semibold">Experience</h2>
        {experience.map((job) => (
          <article key={`${job.company}-${job.title}`} className="space-y-2">
            <h3 className="font-medium">
              {job.title} · {job.company}
            </h3>
            <p className="text-sm text-muted">
              {job.location} · {job.date}
            </p>
            <ul className="list-disc space-y-1 pl-5 text-sm">
              {job.accomplishments.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Skills</h2>
        <ul className="flex flex-wrap gap-2 text-sm">
          {skills.map((skill) => (
            <li key={skill} className="rounded-full border border-black/10 px-3 py-1 dark:border-white/15">
              {skill}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
