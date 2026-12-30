import type { MetadataRoute } from "next";

import { projects, site } from "@/lib/content";

/** Every public page, for the sitemap. Keep it in step with the routes in src/app. */
export function sitemapEntries(): MetadataRoute.Sitemap {
  const pages = ["/", "/projects", "/about", "/resume"];
  const caseStudies = projects.filter((project) => project.caseStudy).map((project) => `/projects/${project.slug}`);
  return [...pages, ...caseStudies].map((path) => ({ url: new URL(path, site.url).toString() }));
}

/**
 * Crawlers may read production only. Every other version branch deploys as a
 * Vercel preview, which also sends X-Robots-Tag: noindex (next.config.ts).
 */
export function robotsRules(vercelEnv: string | undefined): MetadataRoute.Robots {
  if (vercelEnv === "preview") return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/" }, sitemap: new URL("/sitemap.xml", site.url).toString() };
}
