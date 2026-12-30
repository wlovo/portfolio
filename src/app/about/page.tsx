import type { Metadata } from "next";
import Image from "next/image";

import { buttonVariants } from "@/components/ui/button";
import { about, education, experience, resume } from "@/lib/content";

export const metadata: Metadata = { title: "About", alternates: { canonical: "/about" } };

const current = experience[0];
const facts = [
  { label: "Based in", value: resume.location },
  ...(current ? [{ label: "Now", value: `${current.title}, ${current.company}` }] : []),
  ...about.quickFacts,
];
const honors = education.info.find((item) => item.label === "Honors")?.value;
const minors = education.info.find((item) => item.label === "Minors")?.value;

function Eyebrow({ children, id }: { children: string; id: string }) {
  return (
    <h2 id={id} className="text-[13px] font-medium tracking-wide text-primary uppercase">
      {children}
    </h2>
  );
}

export default function AboutPage() {
  return (
    <div className="flex flex-col gap-16 pt-6 pb-8">
      <section aria-labelledby="about-title" className="grid gap-8 md:grid-cols-[280px_minmax(0,1fr)] md:gap-16">
        <Image
          src={about.image}
          alt={about.imageAlt}
          width={640}
          height={640}
          sizes="(min-width: 768px) 280px, 200px"
          preload
          className="size-50 rounded-2xl object-cover md:size-70"
        />
        <div className="flex max-w-2xl flex-col gap-5">
          <p className="text-[13px] font-medium tracking-wide text-primary uppercase">About</p>
          <h1 id="about-title" className="text-4xl font-semibold tracking-tight sm:text-[40px] sm:leading-12">
            {about.greeting}
          </h1>
          {about.bio.map((paragraph) => (
            <p key={paragraph} className="text-lg">
              {paragraph}
            </p>
          ))}
          <p className="mt-2 flex flex-wrap gap-3">
            {about.social.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={buttonVariants({ variant: "outline", size: "lg", className: "h-11 px-5 text-[15px]" })}
              >
                {link.label}
              </a>
            ))}
          </p>
        </div>
      </section>

      <div className="grid gap-6 rounded-xl bg-card p-8 ring-1 ring-foreground/10 md:grid-cols-3 md:gap-12">
        <section aria-labelledby="facts-title" className="flex flex-col gap-4">
          <Eyebrow id="facts-title">Quick facts</Eyebrow>
          <dl className="flex flex-col gap-4">
            {facts.map((fact) => (
              <div key={fact.label} className="flex flex-col gap-0.5">
                <dt className="text-sm text-muted-foreground">{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="education-title" className="flex flex-col gap-4">
          <Eyebrow id="education-title">Education</Eyebrow>
          <div className="flex flex-col gap-3">
            <h3 className="text-xl font-semibold">{education.degree}</h3>
            <p className="text-sm text-muted-foreground">
              {education.school} · {education.date} · GPA {education.gpa}
            </p>
            {(honors ?? minors) && (
              <p>
                {honors && `${honors}.`} {minors && `Minors in ${minors.replace(", ", " and ")}.`}
              </p>
            )}
          </div>
        </section>

        <section aria-labelledby="research-title" className="flex flex-col gap-4">
          <Eyebrow id="research-title">Research</Eyebrow>
          <div className="flex flex-col gap-3">
            <h3 className="text-xl font-semibold">{education.research.title}</h3>
            <p>{education.research.description}</p>
            <ul className="flex flex-col gap-2 text-sm">
              {education.research.links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-primary hover:underline">
                    {link.label} <span aria-hidden>→</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}
