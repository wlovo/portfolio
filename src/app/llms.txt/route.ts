import { portfolioTools } from "@/lib/agent/tools";
import { about, archive, education, experience, home, projects, site, skills } from "@/lib/content";

/** llms.txt: a plain Markdown summary of the site for language models. Prerendered at build. */
export function GET() {
  const body = [
    `# ${site.fullName}`,
    "",
    `> ${site.role} at ${site.company}. ${site.metadata.description}`,
    "",
    `Site: ${site.url}`,
    "",
    home.hero.headline,
    "",
    ...about.bio,
    "",
    "## Experience",
    ...experience.map((job) => `- ${job.title}, ${job.company} (${job.date})`),
    "",
    "## Projects",
    ...projects.map((p) => `- [${p.name}](${p.links[0]?.href ?? "/projects"}): ${p.description}`),
    "",
    "## Earlier projects",
    ...archive.map((p) => `- [${p.name}](${p.href}): ${p.description}`),
    "",
    "## Education",
    `- ${education.degree}, ${education.school} (${education.date})`,
    `- Research: ${education.research.description}`,
    "",
    "## Skills",
    skills.join(", "),
    "",
    "Résumé: /resume",
    ...(site.resume && !site.resume.placeholder ? [`Résumé (PDF): ${site.resume.href}`] : []),
    "",
    "## Agent access",
    `- MCP server (Streamable HTTP, read-only): ${site.url}/api/mcp`,
    "- WebMCP tools are registered in supporting browsers on every page.",
    ...portfolioTools.map((tool) => `- \`${tool.name}\`: ${tool.description}`),
    "",
  ].join("\n");

  return new Response(body, { headers: { "content-type": "text/markdown; charset=utf-8" } });
}
