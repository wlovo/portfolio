import type { Metadata } from "next";
import Image from "next/image";

import { ResumeLink } from "@/components/resume-link";
import { about, education } from "@/lib/content";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-10">
      <section className="space-y-4">
        <h1 className="text-3xl font-semibold tracking-tight">About</h1>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
          <Image
            src={about.image}
            alt={about.imageAlt}
            width={640}
            height={640}
            sizes="160px"
            preload
            className="size-40 shrink-0 rounded-full object-cover"
          />
          <div className="space-y-4">
            {about.bio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p className="flex flex-wrap gap-4 text-sm">
              {about.social.map((link) => (
                <a key={link.href} href={link.href} className="text-primary underline">
                  {link.label}
                </a>
              ))}
              <ResumeLink />
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Education</h2>
        <p className="font-medium">
          {education.degree} · {education.school}
        </p>
        <p className="text-sm text-muted-foreground">
          {education.location} · {education.date} · GPA {education.gpa}
        </p>
        <ul className="list-disc space-y-1 pl-5 text-sm">
          {education.info.map((item) => (
            <li key={item.label}>
              {item.label}: {item.value}
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Relevant coursework</h2>
        <ul className="grid gap-1 text-sm sm:grid-cols-2">
          {education.coursework.map((course) => (
            <li key={course}>{course}</li>
          ))}
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Research</h2>
        <p className="text-sm">{education.research.description}</p>
        <p className="flex gap-4 text-sm">
          {education.research.links.map((link) => (
            <a key={link.href} href={link.href} className="text-primary underline">
              {link.label}
            </a>
          ))}
        </p>
      </section>
    </div>
  );
}
