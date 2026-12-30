import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const pages = [
  { path: "/", heading: /William/ },
  { path: "/projects", heading: /Things I.ve built/ },
  { path: "/about", heading: /Hi, I.m William/ },
  { path: "/resume", heading: /William H\. Lovo/ },
  { path: "/projects/portfolio-v4", heading: /Portfolio v4/ },
];

for (const { path, heading } of pages) {
  test.describe(path, () => {
    test("loads with its heading, no console errors and no missing files", async ({ page }) => {
      const errors: string[] = [];
      page.on("console", (message) => {
        // Failed requests are checked below, with their URLs.
        if (message.type() === "error" && !message.text().startsWith("Failed to load resource")) {
          errors.push(message.text());
        }
      });
      page.on("response", (response) => {
        // Vercel serves its analytics scripts under /_vercel only when deployed.
        const url = new URL(response.url());
        if (response.status() >= 400 && !url.pathname.startsWith("/_vercel/")) {
          errors.push(`${response.status()} ${url.pathname}`);
        }
      });
      await page.goto(path);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(heading);
      await page.waitForLoadState("networkidle");
      expect(errors).toEqual([]);
    });

    for (const scheme of ["light", "dark"] as const) {
      test(`passes an axe WCAG 2.1 AA scan in ${scheme} mode`, async ({ page }) => {
        await page.emulateMedia({ colorScheme: scheme });
        await page.goto(path);
        // Open the Agent mode panel so its contents are scanned too.
        await page.getByText("Agent mode").click();
        const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
        const violations = results.violations.map(
          (violation) => `${violation.id}: ${violation.nodes.map((node) => node.target.join(" ")).join(", ")}`,
        );
        expect(violations).toEqual([]);
      });
    }
  });
}

test("serves llms.txt as Markdown", async ({ request }) => {
  const response = await request.get("/llms.txt");
  expect(response.ok()).toBe(true);
  expect(response.headers()["content-type"]).toContain("text/markdown");
});

test("serves robots.txt and a sitemap on the production origin", async ({ request }) => {
  const robots = await request.get("/robots.txt");
  expect(robots.ok()).toBe(true);
  expect(await robots.text()).toContain("Sitemap: https://wlovo.vercel.app/sitemap.xml");
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.ok()).toBe(true);
  expect(await sitemap.text()).toContain("<loc>https://wlovo.vercel.app/resume</loc>");
});

test("points each page's canonical link at the production origin", async ({ page }) => {
  await page.goto("/about");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://wlovo.vercel.app/about");
});
