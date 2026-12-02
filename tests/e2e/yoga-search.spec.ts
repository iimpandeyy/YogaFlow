import { expect, test, type Page } from "@playwright/test";

/**
 * Figma Flow 1 (Search/Filter) against the seeded content (Issue #12). Assertions avoid fixed
 * totals so they hold for any seed with at least the documented placeholder practices.
 */

const searchbox = (page: Page) => page.getByRole("searchbox", { name: "Search Yoga" });
const count = (page: Page) => page.locator("[data-result-count]");
const cards = (page: Page) => page.getByRole("article");

async function totalCount(page: Page): Promise<number> {
  const text = (await count(page).textContent()) ?? "";
  const match = text.match(/(\d+) practices?$/);
  if (!match) throw new Error(`unexpected count text: ${text}`);
  return Number(match[1]);
}

test.beforeEach(async ({ page }) => {
  await page.goto("/yoga");
  await expect(searchbox(page)).toBeVisible();
});

test("search, filters, chips, no-results recovery, and Clear all work together", async ({
  page,
}) => {
  const total = await totalCount(page);
  await expect(cards(page)).toHaveCount(total);

  // Case-insensitive title search.
  await searchbox(page).fill("PLANK");
  await expect(cards(page)).toHaveCount(1);
  await expect(page.getByRole("link", { name: "Plank Pose" })).toBeVisible();
  await expect(count(page)).toHaveText(`Showing 1 of ${total} practices`);

  // Adding a conflicting filter gives no results with a recovery action.
  await page.getByRole("combobox", { name: "Difficulty" }).selectOption("Beginner");
  await expect(cards(page)).toHaveCount(0);
  await expect(
    page.getByRole("heading", { name: "No Yoga practices match your search and filters" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Clear search and filters" }).click();
  await expect(cards(page)).toHaveCount(total);
  await expect(searchbox(page)).toBeFocused();

  // Body focus filter, then remove it from its chip.
  await page.getByRole("combobox", { name: "Body focus" }).selectOption("Hips");
  const hipsCount = await cards(page).count();
  expect(hipsCount).toBeGreaterThan(0);
  expect(hipsCount).toBeLessThan(total);
  await page.getByRole("button", { name: "Remove Body focus: Hips" }).click();
  await expect(cards(page)).toHaveCount(total);

  // Summary keyword search, then Clear all.
  await searchbox(page).fill("resting");
  await expect(page.getByRole("link", { name: "Child's Pose" })).toBeVisible();
  await page.getByRole("button", { name: "Clear all" }).click();
  await expect(cards(page)).toHaveCount(total);
  await expect(searchbox(page)).toHaveValue("");
});

test("controls are keyboard-operable and a filtered card opens its details", async ({ page }) => {
  await searchbox(page).focus();
  await page.keyboard.type("warrior");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("combobox", { name: "Difficulty" })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("combobox", { name: "Body focus" })).toBeFocused();

  await page.getByRole("link", { name: "Warrior II" }).click();
  await expect(page).toHaveURL(/\/yoga\/warrior-ii$/);
  await expect(page.getByRole("heading", { level: 1, name: "Warrior II" })).toBeVisible();
});

test("no horizontal overflow with filters active at 375px", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await searchbox(page).fill("pose");
  await page.getByRole("combobox", { name: "Body focus" }).selectOption("Shoulders");
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);
});
