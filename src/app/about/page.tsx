import type { Metadata } from "next";

import { about, education } from "@/lib/content";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <div className="space-y-10">
      <section className="space-y-4">
        <h1 className="text-3xl font-semibold tracking-tight">About</h1>
        {about.bio.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <p className="flex gap-4 text-sm">
          {about.social.map((link) => (
            <a key={link.href} href={link.href} className="text-accent underline">
              {link.label}
            </a>
          ))}
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="text-xl font-semibold">Education</h2>
        <p className="font-medium">
          {education.degree} · {education.school}
        </p>
        <p className="text-sm text-muted">
          {education.location} · {education.date}
        </p>
        <ul className="list-disc space-y-1 pl-5 text-sm">
          {education.info.map((item) => (
            <li key={item.label}>
              {item.label}: {item.value}
            </li>
          ))}
        </ul>
        <p className="text-sm">{education.research.description}</p>
      </section>
    </div>
  );
}
