import { describe, expect, it } from "vitest";

import { projects, site } from "@/lib/content";
import { robotsRules, sitemapEntries } from "@/lib/seo";

describe("sitemap", () => {
  it("lists each page and case study on the production origin", () => {
    const urls = sitemapEntries().map((entry) => entry.url);
    expect(urls).toContain(`${site.url}/`);
    expect(urls).toContain(`${site.url}/resume`);
    for (const project of projects.filter((p) => p.caseStudy)) {
      expect(urls).toContain(`${site.url}/projects/${project.slug}`);
    }
    for (const url of urls) expect(url.startsWith(`${site.url}/`)).toBe(true);
  });
});

describe("robots", () => {
  it("lets crawlers read production and points them to the sitemap", () => {
    expect(robotsRules("production")).toEqual({
      rules: { userAgent: "*", allow: "/" },
      sitemap: `${site.url}/sitemap.xml`,
    });
    expect(robotsRules(undefined).rules).toEqual({ userAgent: "*", allow: "/" });
  });

  it("keeps crawlers out of previews", () => {
    expect(robotsRules("preview")).toEqual({ rules: { userAgent: "*", disallow: "/" } });
  });
});
