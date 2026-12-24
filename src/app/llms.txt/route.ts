import { portfolioTools } from "@/lib/agent/tools";
import { about, experience, projects, site, skills } from "@/lib/content";

/** llms.txt: a plain Markdown summary of the site for language models. Prerendered at build. */
export function GET() {
  const body = [
    `# ${site.fullName}`,
    "",
    `> ${site.role} at ${site.company}. ${site.metadata.description}`,
    "",
    ...about.bio,
    "",
    "## Experience",
    ...experience.map((job) => `- ${job.title}, ${job.company} (${job.date})`),
    "",
    "## Projects",
    ...projects.map((p) => `- [${p.name}](${p.links[0]?.href ?? "/projects"}): ${p.description}`),
    "",
    "## Skills",
    skills.join(", "),
    "",
    "## Agent access",
    "- MCP server (Streamable HTTP, read-only): /api/mcp",
    "- WebMCP tools are registered in supporting browsers on every page.",
    ...portfolioTools.map((tool) => `- \`${tool.name}\`: ${tool.description}`),
    "",
  ].join("\n");

  return new Response(body, { headers: { "content-type": "text/markdown; charset=utf-8" } });
}
