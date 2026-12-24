import { z } from "zod";

import { about, archive, education, experience, projects, site, skills } from "@/lib/content";

/**
 * One set of read-only tools, shared by both agent surfaces:
 * - the remote MCP server at /api/mcp (server-side, any MCP client), and
 * - WebMCP in the browser (client-side, the visitor's own browser agent).
 *
 * Every tool is pure: it reads the typed content layer and returns JSON.
 * That keeps the two surfaces in step and makes the tools easy to unit test.
 */

export type ToolDefinition<S extends z.ZodObject = z.ZodObject, R = unknown> = {
  name: string;
  title: string;
  description: string;
  inputSchema: S;
  run: (input: z.infer<S>) => R;
};

/** Any tool, with its input and output types widened, for code that loops over them. */
export type AnyTool = ToolDefinition<z.ZodObject, unknown>;

function defineTool<S extends z.ZodObject, R>(tool: ToolDefinition<S, R>): ToolDefinition<S, R> {
  return tool;
}

const normalize = (value: string) => value.toLowerCase().trim();

export const getProfile = defineTool({
  name: "get_profile",
  title: "Get profile",
  description: `Who ${site.name} is: role, employer, a short bio and links to GitHub and LinkedIn.`,
  inputSchema: z.object({}),
  run: () => ({
    name: site.fullName,
    role: site.role,
    company: site.company,
    bio: about.bio,
    links: about.social,
    resume: site.resume ?? null,
  }),
});

export const listProjects = defineTool({
  name: "list_projects",
  title: "List projects",
  description: `List ${site.name}'s portfolio projects, optionally filtered by a technology tag such as "Go" or "React".`,
  inputSchema: z.object({
    tag: z.string().optional().describe("Only return projects with this technology tag (case-insensitive)."),
  }),
  run: ({ tag }) =>
    projects
      .filter((project) => !tag || project.tags.some((t) => normalize(t) === normalize(tag)))
      .map(({ slug, name, description, tags, links }) => ({ slug, name, description, tags, links })),
});

export const listEarlierProjects = defineTool({
  name: "list_earlier_projects",
  title: "List earlier projects",
  description: `Older and smaller work by ${site.name}: class projects, data visualizations and earlier versions of this site.`,
  inputSchema: z.object({}),
  run: () => archive,
});

export const getProject = defineTool({
  name: "get_project",
  title: "Get project",
  description: "Get one project by its slug, as returned by list_projects.",
  inputSchema: z.object({
    slug: z.string().describe("The project's slug, for example dev-env-mcp."),
  }),
  run: ({ slug }) => {
    const project = projects.find((p) => p.slug === slug);
    if (!project) {
      return { error: `No project with slug "${slug}".`, slugs: projects.map((p) => p.slug) };
    }
    return project;
  },
});

export const getExperience = defineTool({
  name: "get_experience",
  title: "Get work experience",
  description: `${site.name}'s work history: companies, titles, dates, accomplishments and the technologies used.`,
  inputSchema: z.object({}),
  run: () => experience,
});

export const getEducationAndSkills = defineTool({
  name: "get_education_and_skills",
  title: "Get education and skills",
  description: `${site.name}'s degree, honors, research and the list of technical skills.`,
  inputSchema: z.object({}),
  run: () => ({ education, skills }),
});

export const searchPortfolio = defineTool({
  name: "search_portfolio",
  title: "Search portfolio",
  description: `Search ${site.name}'s experience, projects and skills for a keyword, such as "DynamoDB" or "passkeys".`,
  inputSchema: z.object({
    query: z.string().min(2).describe("A keyword or short phrase to search for."),
  }),
  run: ({ query }) => {
    const q = normalize(query);
    const has = (text: string) => normalize(text).includes(q);
    return {
      projects: projects
        .filter((p) => has(p.name) || has(p.description) || p.tags.some(has))
        .map((p) => ({ slug: p.slug, name: p.name })),
      earlierProjects: archive
        .filter((p) => has(p.name) || has(p.description) || p.tags.some(has))
        .map((p) => ({ name: p.name, href: p.href })),
      experience: experience.flatMap((job) =>
        job.accomplishments.filter(has).map((accomplishment) => ({ company: job.company, accomplishment })),
      ),
      skills: skills.filter(has),
    };
  },
});

/** The tools both surfaces expose, in display order. */
export const portfolioTools = [
  getProfile,
  searchPortfolio,
  listProjects,
  getProject,
  listEarlierProjects,
  getExperience,
  getEducationAndSkills,
] as AnyTool[];
