import { z } from "zod";

/**
 * Zod schemas for the site's content. These are the single source of truth:
 * the typed loader in `./index.ts` validates the raw JSON against them, and the
 * content types are inferred from them via `z.infer`.
 *
 * Edit content in `src/content/*.json` — these schemas only describe its shape.
 * String fields are kept permissive (plain `z.string()` for hrefs/paths) so
 * relative URLs and image paths validate without friction.
 */

const linkSchema = z.object({
  label: z.string(),
  href: z.string(),
});

const infoItemSchema = z.object({
  label: z.string(),
  value: z.string(),
});

export const experienceSchema = z.object({
  company: z.string(),
  title: z.string(),
  location: z.string(),
  date: z.string(),
  /** Short years for the home page, such as "2024 – now". */
  period: z.string().optional(),
  accomplishments: z.array(z.string()),
  /** One-line versions of the main accomplishments, for the home page. */
  highlights: z.array(z.string()).optional(),
  tags: z.array(z.string()),
  /** The few tags the home page shows; the full list stays in `tags`. */
  featuredTags: z.array(z.string()).optional(),
  /** The tags the résumé page shows, when they differ from `tags`. */
  resumeTags: z.array(z.string()).optional(),
});

export const projectSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  name: z.string(),
  description: z.string(),
  links: z.array(linkSchema),
  tags: z.array(z.string()),
  image: z.string().optional(),
  /** A short description for project cards. */
  summary: z.string().optional(),
  /** The projects page filter this project shows under. Projects without one show only under All. */
  category: z.enum(["ai", "web", "research"]).optional(),
  /** Shown large at the top of the projects page. At most one project sets it. */
  featured: z.boolean().optional(),
  /** A terminal-style card cover, used in place of an image. */
  cover: z.object({ command: z.string(), output: z.string() }).optional(),
  /** A case study page at /projects/<slug>. Projects without one link out instead. */
  caseStudy: z
    .object({
      /** One or two sentences under the page title. */
      intro: z.string(),
      overview: z.string(),
      build: z.string(),
      glance: z.array(z.object({ label: z.string(), value: z.string() })).min(1),
      /** Files to show as a tree, as paths from the repository root. */
      files: z.array(z.string()).optional(),
      /** A short excerpt of real code. content.test.ts checks every line is in the file. */
      code: z.object({ file: z.string(), href: z.url(), lines: z.array(z.string()).min(1) }).optional(),
      quality: z.object({ body: z.string(), checks: z.array(z.string()).min(1) }).optional(),
    })
    .optional(),
});

export const educationSchema = z.object({
  school: z.string(),
  degree: z.string(),
  gpa: z.string(),
  location: z.string(),
  date: z.string(),
  info: z.array(infoItemSchema),
  coursework: z.array(z.string()),
  research: z.object({
    title: z.string(),
    description: z.string(),
    links: z.array(linkSchema),
  }),
});

export const aboutSchema = z.object({
  image: z.string(),
  imageAlt: z.string(),
  /** The About page heading. */
  greeting: z.string(),
  bio: z.array(z.string()),
  /** Extra facts for the About page, after where William is based and his current role. */
  quickFacts: z.array(z.object({ label: z.string(), value: z.string() })),
  social: z.array(linkSchema),
});

export const skillsSchema = z.array(z.string());

/** Older and smaller work, listed briefly under "Earlier projects". */
export const archiveItemSchema = z.object({
  name: z.string(),
  description: z.string(),
  year: z.string().optional(),
  tags: z.array(z.string()),
  href: z.string(),
});

export const siteSchema = z.object({
  name: z.string(),
  /** The production origin, such as "https://wlovo.vercel.app". Canonical links, Open Graph and the sitemap use it. */
  url: z.url({ protocol: /^https$/ }).refine((url) => !url.endsWith("/"), "Leave off the trailing slash"),
  fullName: z.string(),
  role: z.string(),
  company: z.string(),
  startDate: z.string(),
  /**
   * Résumé PDF in /public, e.g. "/resume.pdf". Leave out to hide the download link.
   * Set `placeholder: true` while the PDF is a stand-in, and `updated` once it's real.
   */
  resume: z
    .object({
      href: z.string().regex(/^\/[\w.-]+\.pdf$/),
      updated: z.string().optional(),
      placeholder: z.boolean().optional(),
    })
    .optional(),
  /** The "let's talk" block at the foot of every page. Its button goes to the LinkedIn link in about.json. */
  contact: z.object({
    eyebrow: z.string(),
    title: z.string(),
    body: z.string(),
    cta: z.string(),
  }),
  metadata: z.object({
    title: z.string(),
    description: z.string(),
    keywords: z.array(z.string()),
  }),
});

/**
 * The home page's own copy. `{years}` is replaced with the years since site.startDate, and
 * `{projects}` with the number of projects.
 */
export const homeSchema = z.object({
  hero: z.object({ headline: z.string(), subcopy: z.string(), focus: z.string() }),
  stats: z.array(z.object({ value: z.string(), caption: z.string() })).length(4),
  /** Slugs from projects.json, in the order the home page shows them. */
  featuredProjects: z.array(z.string()).min(1).max(3),
  agents: z.object({
    eyebrow: z.string(),
    title: z.string(),
    body: z.string(),
    /** An example agent run, shown until a real agent calls a tool. */
    exampleRun: z.array(
      z.object({
        title: z.string(),
        description: z.string(),
        code: z.boolean().optional(),
        running: z.boolean().optional(),
      }),
    ),
  }),
});

export type Project = z.infer<typeof projectSchema>;

/** The résumé page's own copy. `{years}` is replaced with the years since site.startDate. */
export const resumeSchema = z.object({
  summary: z.string(),
  location: z.string(),
  focus: z.string(),
  skillGroups: z.array(z.object({ name: z.string(), skills: z.array(z.string()).min(1) })).min(1),
});
