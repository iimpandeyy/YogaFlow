import { expect, test, type Page } from "@playwright/test";

/**
 * Catalog-wide checks for the expanded library (Issue #50). Data-independent: every assertion is
 * derived from what the pages list, so it holds for any seeded library size.
 */

const LIBRARIES = [
  { path: "/yoga", name: "Yoga" },
  { path: "/breathwork", name: "Breathwork" },
  { path: "/meditation", name: "Meditation" },
] as const;

const cards = (page: Page) => page.getByRole("main").getByRole("article");
const count = (page: Page) => page.locator("[data-result-count]");

async function cardLinks(page: Page): Promise<{ title: string; href: string }[]> {
  await expect(cards(page).first()).toBeVisible();
  return cards(page)
    .getByRole("link")
    .evaluateAll((links) =>
      links.map((link) => ({
        title: (link.textContent ?? "").trim(),
        href: link.getAttribute("href") ?? "",
      })),
    );
}

async function totalCount(page: Page): Promise<number> {
  const text = (await count(page).textContent()) ?? "";
  const match = text.match(/(\d+) practices?$/);
  if (!match) throw new Error(`unexpected count text: ${text}`);
  return Number(match[1]);
}

async function optionValues(page: Page, name: string): Promise<string[]> {
  const values = await page
    .getByRole("combobox", { name })
    .locator("option")
    .evaluateAll((options) => options.map((option) => (option as HTMLOptionElement).value));
  return values.filter((value) => value !== "");
}

for (const library of LIBRARIES) {
  test(`every ${library.name} card opens a complete detail page`, async ({ page }) => {
    test.setTimeout(180_000);
    await page.goto(library.path);
    const links = await cardLinks(page);
    expect(links.length).toBeGreaterThan(0);
    expect(new Set(links.map((link) => link.href)).size).toBe(links.length);

    for (const { title, href } of links) {
      await page.goto(href);
      await expect(page.getByRole("heading", { level: 1, name: title, exact: true })).toBeVisible();
      const image = page.getByRole("main").locator("header img").first();
      await expect(image).toBeVisible();
      const alt = (await image.getAttribute("alt"))?.trim();
      if (alt) {
        expect(alt, `${href} image alt`).toBeTruthy();
      } else {
        // A decorative photo (owner decision 2026-12-13) comes with an instructional illustration
        // that carries the description, shown with the steps.
        const illustration = page.locator('[data-slot="instructional-illustration"] img');
        await expect(illustration, `${href} instructional illustration`).toBeVisible();
        expect(
          (await illustration.getAttribute("alt"))?.trim(),
          `${href} illustration alt`,
        ).toBeTruthy();
      }
      await expect(
        page.getByRole("heading", { level: 2, name: "Safety & Caution", exact: true }),
      ).toBeVisible();
    }
  });
}

test.describe("Yoga filters across the whole library", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/yoga");
    await expect(cards(page).first()).toBeVisible();
  });

  test("each Body focus and Difficulty option yields at least one result", async ({ page }) => {
    const total = await totalCount(page);
    for (const name of ["Body focus", "Difficulty"]) {
      const select = page.getByRole("combobox", { name });
      const values = await optionValues(page, name);
      expect(values.length, `${name} options`).toBeGreaterThan(0);
      for (const value of values) {
        await select.selectOption(value);
        await expect(count(page)).toHaveText(/^Showing \d+ of \d+ practices?$/);
        const shown = await cards(page).count();
        expect(shown, `${name}: ${value}`).toBeGreaterThan(0);
        expect(shown).toBeLessThanOrEqual(total);
        for (let i = 0; i < shown; i++) await expect(cards(page).nth(i)).toContainText(value);
      }
      await select.selectOption("");
      await expect(cards(page)).toHaveCount(total);
    }
  });

  test("a combined filter narrows the results and Clear all restores the total", async ({
    page,
  }) => {
    const total = await totalCount(page);
    await page.getByRole("combobox", { name: "Difficulty" }).selectOption("Beginner");
    await expect(count(page)).toHaveText(/^Showing \d+ of \d+ practices?$/);
    const beginner = await cards(page).count();
    expect(beginner).toBeGreaterThan(0);

    await page.getByRole("combobox", { name: "Body focus" }).selectOption("Hips");
    const combined = await cards(page).count();
    expect(combined).toBeGreaterThan(0);
    expect(combined).toBeLessThan(beginner);
    await expect(count(page)).toHaveText(`Showing ${combined} of ${total} practices`);
    for (let i = 0; i < combined; i++) {
      await expect(cards(page).nth(i)).toContainText("Beginner");
      await expect(cards(page).nth(i)).toContainText("Hips");
    }

    await page.getByRole("button", { name: "Clear all" }).click();
    await expect(cards(page)).toHaveCount(total);
    await expect(page.getByRole("combobox", { name: "Difficulty" })).toHaveValue("");
    await expect(page.getByRole("combobox", { name: "Body focus" })).toHaveValue("");
  });
});
