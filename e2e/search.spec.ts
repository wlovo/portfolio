import { expect, test } from "@playwright/test";

test("Ctrl K opens the site search and a result opens its page", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");
  await page.keyboard.press("Control+k");
  const dialog = page.getByRole("dialog", { name: "Search the site" });
  await expect(dialog).toBeVisible();
  await dialog.getByRole("combobox").fill("résumé");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/resume$/);
});

test("the Search button opens the same dialog", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");
  await page.getByRole("button", { name: "Search", exact: true }).click();
  await expect(page.getByRole("dialog", { name: "Search the site" })).toBeVisible();
});
