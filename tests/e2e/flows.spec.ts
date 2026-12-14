import { expect, test, type Page } from "@playwright/test";

/**
 * The three SDD-verified flows (SDD §6.2; Issue #21), at one mobile and one desktop viewport.
 * They run against the seeded content: the repository seed through the local stand-in in CI.
 *
 * Flow 1: Home → Yoga Library → search/filter with no-results recovery → details, caution and
 *         wellness disclaimer visible.
 * Flow 2: details → save to Favorites → Favorites → reload (persists) → reopen → remove →
 *         empty-state recovery.
 * Flow 3: add three practices of different types to the Routine → Routine → reload (persists) →
 *         remove one.
 */

const VIEWPORTS = [
  { name: "mobile", width: 375, height: 812 },
  { name: "desktop", width: 1280, height: 800 },
] as const;

const DISCLAIMER =
  "YogaFlow provides general wellness information for educational purposes only. It is not medical advice and is not a substitute for guidance from a qualified health professional.";

/** Follows a primary navigation link, opening the mobile menu first when it is collapsed. */
async function navigate(page: Page, name: string) {
  const menu = page.getByRole("button", { name: "Menu" });
  if (await menu.isVisible()) await menu.click();
  await page
    .getByRole("navigation", { name: "Primary" })
    .getByRole("link", { name, exact: true })
    .click();
}

async function expectCautionAndDisclaimer(page: Page) {
  await expect(
    page.getByRole("heading", { level: 2, name: "Safety & Caution", exact: true }),
  ).toBeVisible();
  await expect(page.locator('[data-slot="wellness-disclaimer"]')).toHaveText(DISCLAIMER);
}

for (const viewport of VIEWPORTS) {
  test.describe(`SDD flows, ${viewport.name} (${viewport.width}px)`, () => {
    test.use({ viewport: { width: viewport.width, height: viewport.height } });

    test("Flow 1: Home → Yoga search and filters → practice details with safety context", async ({
      page,
    }) => {
      await page.goto("/");
      await navigate(page, "Yoga");
      await expect(page).toHaveURL(/\/yoga$/);
      const search = page.getByRole("searchbox", { name: "Search Yoga" });
      await expect(search).toBeVisible();

      await search.fill("plank");
      await expect(page.getByRole("link", { name: "Plank Pose" })).toBeVisible();

      // A conflicting filter gives no results, with a recovery action.
      await page.getByRole("combobox", { name: "Difficulty" }).selectOption("Beginner");
      await expect(
        page.getByRole("heading", { name: "No Yoga practices match your search and filters" }),
      ).toBeVisible();
      await page.getByRole("button", { name: "Clear search and filters" }).click();
      await expect(search).toHaveValue("");

      await search.fill("child");
      await page.getByRole("link", { name: "Child's Pose" }).click();
      await expect(
        page.getByRole("heading", { level: 1, name: "Child's Pose", exact: true }),
      ).toBeVisible();
      await expectCautionAndDisclaimer(page);
    });

    test("Flow 2: save to Favorites, persist across reload, reopen, remove, recover", async ({
      page,
    }) => {
      await page.goto("/yoga/childs-pose");
      await page.getByRole("button", { name: "Save to Favorites" }).click();
      await expect(page.getByRole("button", { name: "Saved to Favorites" })).toBeVisible();

      await navigate(page, "Favorites");
      await expect(page.getByRole("heading", { level: 1, name: "Favorites" })).toBeVisible();
      await expect(page.getByRole("link", { name: /Child's Pose/ })).toBeVisible();

      await page.reload();
      await expect(page.getByRole("link", { name: /Child's Pose/ })).toBeVisible();

      await page
        .getByRole("link", { name: /Child's Pose/ })
        .first()
        .click();
      await expect(
        page.getByRole("heading", { level: 1, name: "Child's Pose", exact: true }),
      ).toBeVisible();
      await expect(page.getByRole("button", { name: "Saved to Favorites" })).toBeVisible();

      await navigate(page, "Favorites");
      await page.getByRole("button", { name: "Remove Child's Pose from Favorites" }).click();
      await expect(page.getByRole("heading", { name: "No Favorites yet" })).toBeVisible();
      await page.reload();
      await expect(page.getByRole("heading", { name: "No Favorites yet" })).toBeVisible();
      await page.getByRole("main").getByRole("link", { name: "Browse Yoga" }).click();
      await expect(page).toHaveURL(/\/yoga$/);
    });

    test("Flow 3: build a three-practice Routine, persist across reload, remove one", async ({
      page,
    }) => {
      const practices = [
        { path: "/yoga/childs-pose", title: "Child's Pose" },
        { path: "/breathwork/box-breathing", title: "Box Breathing" },
        { path: "/meditation/breath-awareness-meditation", title: "Breath Awareness Meditation" },
      ];
      for (const practice of practices) {
        await page.goto(practice.path);
        await page.getByRole("button", { name: "Add to Routine" }).click();
        await expect(page.getByRole("button", { name: "Added to Routine" })).toBeVisible();
      }

      await navigate(page, "Routine");
      const list = page.getByRole("list", { name: "Practices in your Routine" });
      for (const practice of practices) {
        await expect(list.getByRole("link", { name: new RegExp(practice.title) })).toBeVisible();
      }

      await page.reload();
      for (const practice of practices) {
        await expect(list.getByRole("link", { name: new RegExp(practice.title) })).toBeVisible();
      }

      await list.getByRole("button", { name: "Remove Box Breathing from Routine" }).click();
      await expect(list.getByRole("link", { name: /Box Breathing/ })).toHaveCount(0);
      await page.reload();
      await expect(list.getByRole("link", { name: /Child's Pose/ })).toBeVisible();
      await expect(list.getByRole("link", { name: /Box Breathing/ })).toHaveCount(0);
    });
  });
}
