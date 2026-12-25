import { describe, expect, it } from "vitest";
import { z } from "zod";

import {
  getEducationAndSkills,
  getExperience,
  getProfile,
  getProject,
  listEarlierProjects,
  listProjects,
  portfolioTools,
  searchPortfolio,
} from "@/lib/agent/tools";

describe("portfolio tools", () => {
  it("have unique snake_case names and JSON-schema-convertible inputs", () => {
    const names = portfolioTools.map((tool) => tool.name);
    expect(new Set(names).size).toBe(names.length);
    for (const tool of portfolioTools) {
      expect(tool.name).toMatch(/^[a-z_]+$/);
      expect(z.toJSONSchema(tool.inputSchema)).toMatchObject({ type: "object" });
    }
  });

  it("filters projects by tag, ignoring case", () => {
    const result = listProjects.run({ tag: "go" });
    expect(result.map((p) => p.slug)).toEqual(["dev-env-mcp"]);
  });

  it("returns a helpful error for an unknown project", () => {
    expect(getProject.run({ slug: "nope" })).toMatchObject({ error: expect.stringContaining("nope") });
  });

  it("searches experience, projects and skills", () => {
    const result = searchPortfolio.run({ query: "mcp" });
    expect(result.projects.length).toBeGreaterThan(0);
  });

  it("lists earlier projects with links", () => {
    const earlier = listEarlierProjects.run({});
    expect(earlier.length).toBeGreaterThan(0);
    for (const item of earlier) expect(item.href).toMatch(/^https:\/\//);
  });

  it("includes the résumé entry in the profile", () => {
    expect(getProfile.run({})).toHaveProperty("resume");
  });

  it("finds earlier projects in search", () => {
    expect(searchPortfolio.run({ query: "spark" }).earlierProjects.length).toBeGreaterThan(0);
  });

  it("returns one project by slug", () => {
    expect(getProject.run({ slug: "dev-env-mcp" })).toHaveProperty("slug", "dev-env-mcp");
  });

  it("returns experience, education and skills", () => {
    expect(getExperience.run({}).length).toBeGreaterThan(0);
    const { education, skills } = getEducationAndSkills.run({});
    expect(education.school).toBeTruthy();
    expect(skills.length).toBeGreaterThan(0);
  });
});
