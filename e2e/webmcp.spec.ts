import { expect, test, type Page } from "@playwright/test";

interface StubTool {
  name: string;
  execute: (input?: Record<string, unknown>) => unknown;
}

declare global {
  interface Window {
    __webmcpTools: StubTool[];
  }
}

const live = "WebMCP tools are live in this browser";

/** Stands in for a browser agent: collects every tool the page registers. */
async function stubWebMcp(page: Page) {
  await page.addInitScript(() => {
    window.__webmcpTools = [];
    Object.defineProperty(document, "modelContext", {
      value: {
        registerTool: (tool: StubTool) => {
          window.__webmcpTools.push(tool);
        },
      },
    });
  });
}

test("registers every portfolio and page tool", async ({ page }) => {
  await stubWebMcp(page);
  await page.goto("/");
  await expect(page.getByText(live)).toBeVisible();
  const names = await page.evaluate(() => window.__webmcpTools.map((tool) => tool.name).sort());
  expect(names).toEqual(
    [
      "get_education_and_skills",
      "get_experience",
      "get_profile",
      "get_project",
      "list_earlier_projects",
      "list_projects",
      "navigate_to",
      "search_portfolio",
      "set_theme",
      "show_project",
    ].sort(),
  );
});

test("runs a content tool called with no arguments", async ({ page }) => {
  await stubWebMcp(page);
  await page.goto("/");
  await expect(page.getByText(live)).toBeVisible();
  const profile = await page.evaluate(() =>
    window.__webmcpTools.find((tool) => tool.name === "get_profile")?.execute(undefined),
  );
  expect(profile).toMatchObject({ name: expect.stringContaining("Lovo") });
});

test("navigate_to opens the requested page", async ({ page }) => {
  await stubWebMcp(page);
  await page.goto("/");
  await expect(page.getByText(live)).toBeVisible();
  await page.evaluate(() =>
    window.__webmcpTools.find((tool) => tool.name === "navigate_to")?.execute({ page: "about" }),
  );
  await expect(page).toHaveURL(/\/about$/);
});

test("says WebMCP is unavailable when no agent is present", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("WebMCP isn't available in this browser")).toBeVisible();
});
