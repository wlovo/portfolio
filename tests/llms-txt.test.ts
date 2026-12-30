import { describe, expect, it } from "vitest";

import { GET } from "@/app/llms.txt/route";
import { portfolioTools } from "@/lib/agent/tools";
import { projects, site } from "@/lib/content";

describe("/llms.txt", () => {
  it("serves Markdown that names the owner, every project and every tool", async () => {
    const response = GET();
    expect(response.headers.get("content-type")).toContain("text/markdown");
    const body = await response.text();
    expect(body.startsWith(`# ${site.fullName}`)).toBe(true);
    for (const project of projects) expect(body).toContain(project.name);
    for (const tool of portfolioTools) expect(body).toContain(`\`${tool.name}\``);
  });

  it("gives agents the full production address of the MCP server", async () => {
    const body = await GET().text();
    expect(body).toContain(`Site: ${site.url}`);
    expect(body).toContain(`${site.url}/api/mcp`);
  });

  it("leaves out the résumé while it is a placeholder", async () => {
    const body = await GET().text();
    if (site.resume?.placeholder) expect(body).not.toContain("Résumé (PDF)");
  });
});
