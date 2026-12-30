import { existsSync, readFileSync } from "node:fs";

import { describe, expect, it } from "vitest";

import {
  about,
  archive,
  education,
  experience,
  featuredProjects,
  home,
  projects,
  resume,
  site,
  skills,
} from "@/lib/content";

describe("content", () => {
  it("loads every content file through its schema", () => {
    expect(site.fullName).toBeTruthy();
    expect(about.bio.length).toBeGreaterThan(0);
    expect(experience.length).toBeGreaterThan(0);
    expect(projects.length).toBeGreaterThan(0);
    expect(archive.length).toBeGreaterThan(0);
    expect(education.school).toBeTruthy();
    expect(skills.length).toBeGreaterThan(0);
  });

  it("lists only known skills on the résumé", () => {
    const known = new Set([...skills, ...experience.flatMap((job) => job.tags)]);
    for (const skill of resume.skillGroups.flatMap((group) => group.skills)) expect(known).toContain(skill);
    for (const job of experience) for (const tag of job.resumeTags ?? []) expect(job.tags).toContain(tag);
  });

  it("keeps case studies true to the code they show", () => {
    const thisRepo = "https://github.com/wlovo/portfolio/";
    for (const project of projects) {
      const study = project.caseStudy;
      if (!study) continue;
      const repo = project.links[0]?.href ?? "";
      if (study.code) expect(study.code.href.startsWith(`${repo}/`)).toBe(true);
      // Files and code from this repository are checked against the files themselves.
      if (!`${repo}/`.startsWith(thisRepo)) continue;
      for (const file of study.files ?? []) expect(existsSync(file), file).toBe(true);
      if (study.code) {
        const source = readFileSync(study.code.file, "utf8");
        for (const line of study.code.lines) expect(source, line).toContain(line);
      }
    }
  });

  it("features at most one project on the projects page", () => {
    expect(projects.filter((project) => project.featured).length).toBeLessThanOrEqual(1);
  });

  it("features only projects that exist", () => {
    expect(featuredProjects.map((project) => project.slug)).toEqual(home.featuredProjects);
  });

  it("gives every project a unique slug", () => {
    const slugs = projects.map((project) => project.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("uses https for every outside link", () => {
    const links = [
      ...about.social.map((link) => link.href),
      ...projects.flatMap((project) => project.links.map((link) => link.href)),
      ...education.research.links.map((link) => link.href),
      ...archive.map((item) => item.href),
    ];
    for (const href of links.filter((h) => !h.startsWith("/"))) expect(href).toMatch(/^https:\/\//);
  });

  it("points images at files under public/", () => {
    const images = [about.image, ...projects.flatMap((project) => (project.image ? [project.image] : []))];
    for (const image of images) expect(image).toMatch(/^\/[\w/.-]+\.(png|webp|jpe?g|avif)$/);
  });
});
