import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import Link from "next/link";

import { PrintButton } from "@/components/print-button";
import { ResumeHighlights } from "@/components/resume-highlights";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { about, education, experience, resume, site } from "@/lib/content";
import { experienceYears } from "@/lib/date";
import { fill } from "@/lib/fill";

export const metadata: Metadata = {
  title: "Résumé",
  description: `Résumé of ${site.fullName}, ${site.role}: experience, education, research and skills.`,
  alternates: { canonical: "/resume" },
};

async function Years({ text }: { text: string }) {
  "use cache";
  cacheLife("days");
  return <>{fill(text, { years: experienceYears(site.startDate) })}</>;
}

const linkedIn = about.social.find((link) => link.label === "LinkedIn");
const current = experience[0];
const pdf = site.resume && !site.resume.placeholder ? site.resume : undefined;

function Eyebrow({ children, id }: { children: string; id?: string }) {
  return (
    <h2 id={id} className="text-[13px] font-medium tracking-wide text-primary uppercase">
      {children}
    </h2>
  );
}

export default function ResumePage() {
  return (
    <div className="flex flex-col gap-12 pb-8 print:gap-6 print:pb-0">
      <header className="flex flex-col gap-6 border-b pt-6 pb-10 sm:flex-row sm:items-end sm:justify-between print:pt-0 print:pb-4">
        <div className="flex flex-col gap-3">
          <p className="text-[13px] font-medium tracking-wide text-primary uppercase print:hidden">Résumé</p>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-[40px] sm:leading-12">{site.fullName}</h1>
          <p className="text-lg text-muted-foreground">
            {site.role} · {resume.location}
          </p>
          <p className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
            {about.social.map((link) => (
              <a key={link.href} href={link.href} className="text-primary hover:underline">
                {link.label}
              </a>
            ))}
            <Link href="/" className="text-primary hover:underline">
              Portfolio
            </Link>
          </p>
        </div>
        <div className="flex gap-3 print:hidden">
          {pdf && (
            <a href={pdf.href} download className={buttonVariants({ size: "lg", className: "h-11 px-5 text-[15px]" })}>
              Download PDF
            </a>
          )}
          <PrintButton />
        </div>
      </header>

      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-16 print:block">
        <div className="flex flex-col gap-12 print:gap-6">
          <section aria-labelledby="summary-title" className="flex flex-col gap-3">
            <Eyebrow id="summary-title">Summary</Eyebrow>
            <p className="text-lg">
              <Years text={resume.summary} />
            </p>
          </section>

          <section aria-labelledby="experience-title" className="flex flex-col gap-6">
            <Eyebrow id="experience-title">Experience</Eyebrow>
            <ol className="flex flex-col gap-10 print:gap-5">
              {experience.map((job) => (
                <li key={`${job.company}-${job.title}`} className="flex break-inside-avoid-page flex-col gap-3">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                    <div>
                      <h3 className="text-xl font-semibold">{job.title}</h3>
                      <p className="text-sm text-muted-foreground">
                        {job.company} · {job.location}
                      </p>
                    </div>
                    <p className="font-mono text-sm text-muted-foreground">{job.date.replace("Present", "present")}</p>
                  </div>
                  <ResumeHighlights items={job.accomplishments} company={job.company} />
                  <ul className="flex flex-wrap gap-1.5" aria-label={`Technologies used at ${job.company}`}>
                    {(job.resumeTags ?? job.tags).map((tag) => (
                      <Badge key={tag} variant="secondary" render={<li />} className="font-mono">
                        {tag}
                      </Badge>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="education-title" className="flex break-inside-avoid-page flex-col gap-3">
            <Eyebrow id="education-title">Education</Eyebrow>
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
              <div>
                <h3 className="text-xl font-semibold">{education.degree}</h3>
                <p className="text-sm text-muted-foreground">
                  {education.school} · {education.location}
                </p>
              </div>
              <p className="font-mono text-sm text-muted-foreground">{education.date}</p>
            </div>
            <ul className="flex list-disc flex-col gap-1.5 pl-5">
              <li>GPA {education.gpa}</li>
              {education.info.map((item) => (
                <li key={item.label}>
                  {item.label}: {item.value}
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="research-title" className="flex break-inside-avoid-page flex-col gap-3">
            <Eyebrow id="research-title">Research</Eyebrow>
            <h3 className="text-xl font-semibold">{education.research.title}</h3>
            <p>{education.research.description}</p>
            <p className="flex flex-wrap gap-4 text-sm">
              {education.research.links.map((link) => (
                <a key={link.href} href={link.href} className="text-primary hover:underline">
                  {link.label} <span aria-hidden>→</span>
                </a>
              ))}
            </p>
          </section>
        </div>

        <aside aria-label="At a glance and skills" className="flex flex-col gap-8 print:mt-6 print:gap-4">
          <Card className="[--card-spacing:--spacing(6)] print:ring-0">
            <CardHeader>
              <CardTitle>
                <h2 className="text-[13px] font-medium tracking-wide text-primary uppercase">At a glance</h2>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <dl className="flex flex-col gap-4">
                {[
                  { label: "Experience", value: <Years text="{years} years" /> },
                  ...(current ? [{ label: "Current role", value: `${current.title}, ${current.company}` }] : []),
                  { label: "Focus", value: resume.focus },
                  { label: "Location", value: resume.location },
                ].map((fact) => (
                  <div key={fact.label} className="flex flex-col gap-0.5">
                    <dt className="text-sm text-muted-foreground">{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </CardContent>
            {linkedIn && (
              <CardFooter className="border-t-0 bg-transparent pt-0 print:hidden">
                <a
                  href={linkedIn.href}
                  className={buttonVariants({ size: "lg", className: "h-11 w-full text-[15px]" })}
                >
                  Message me on LinkedIn
                </a>
              </CardFooter>
            )}
          </Card>

          <section aria-labelledby="skills-title" className="flex flex-col gap-5">
            <Eyebrow id="skills-title">Skills</Eyebrow>
            {resume.skillGroups.map((group) => (
              <div key={group.name} className="flex flex-col gap-2">
                <h3 className="text-sm text-muted-foreground">{group.name}</h3>
                <ul className="flex flex-wrap gap-1.5" aria-label={group.name}>
                  {group.skills.map((skill) => (
                    <Badge key={skill} variant="outline" render={<li />} className="font-mono">
                      {skill}
                    </Badge>
                  ))}
                </ul>
              </div>
            ))}
          </section>
        </aside>
      </div>
    </div>
  );
}
