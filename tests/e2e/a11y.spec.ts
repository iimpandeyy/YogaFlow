import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page, type TestInfo } from "@playwright/test";

/**
 * Accessibility and responsive checks for every core screen (Issue #19; US-09, RC-06, RC-07;
 * POLICY §6a: WCAG 2.2 AA).
 *
 * - axe (WCAG 2.0/2.1 A + AA and 2.2 AA rules) at 375px and 1280px: no critical or serious
 *   violations. Moderate and minor findings are attached to the test as annotations.
 * - No horizontal page overflow at 320px (400% zoom reflow, WCAG 1.4.10), 375px, 768px, and 1280px.
 * - Reduced motion switches off animations and transitions.
 *
 * Assertions do not depend on particular practices: screens that need content (details, filters,
 * saved lists) take the first practice from the library and are skipped when a library is empty.
 */

const AXE_TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

const WIDTHS = [
  { width: 320, height: 640, axe: false },
  { width: 375, height: 812, axe: true },
  { width: 768, height: 1024, axe: false },
  { width: 1280, height: 800, axe: true },
] as const;

const LIBRARIES = [
  { label: "Yoga", path: "/yoga" },
  { label: "Breathwork", path: "/breathwork" },
  { label: "Meditation", path: "/meditation" },
] as const;

/**
 * Opens a page and waits until no loading state is shown: the libraries stream their content in
 * after a loading state, and the saved lists show one until browser storage has been read.
 */
async function visit(page: Page, path: string) {
  await page.goto(path);
  await expect(page.locator('[data-state="loading"]')).toHaveCount(0, { timeout: 15_000 });
}

/** Waits until entrance animations have finished, so axe sees the settled page. */
async function settle(page: Page) {
  await page.waitForFunction(() =>
    document
      .getAnimations()
      .every(
        (animation) =>
          animation.playState !== "running" ||
          animation.effect?.getTiming().iterations === Infinity,
      ),
  );
}

async function expectNoHorizontalOverflow(page: Page) {
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow, "horizontal page overflow (px)").toBeLessThanOrEqual(0);
}

async function expectNoSeriousAxeViolations(page: Page, testInfo: TestInfo) {
  await settle(page);
  const results = await new AxeBuilder({ page }).withTags(AXE_TAGS).analyze();
  const blocking = results.violations.filter(
    (violation) => violation.impact === "critical" || violation.impact === "serious",
  );
  const other = results.violations.filter((violation) => !blocking.includes(violation));
  if (other.length > 0) {
    testInfo.annotations.push({
      type: "axe moderate/minor",
      description: other.map((v) => `${v.id} (${v.impact}, ${v.nodes.length})`).join("; "),
    });
  }
  expect(
    blocking.map(
      (v) =>
        `${v.id} [${v.impact}] ${v.help}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`,
    ),
  ).toEqual([]);
}

/** Href of the first practice card in a library, or null when the library shows no cards. */
async function firstPracticeHref(page: Page, libraryPath: string): Promise<string | null> {
  await visit(page, libraryPath);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  const link = page.getByRole("article").first().getByRole("link");
  if ((await link.count()) === 0) return null;
  return link.getAttribute("href");
}

/** Saves the first Yoga practice to Favorites and the Routine. Returns false with no practices. */
async function saveFirstPractice(page: Page): Promise<boolean> {
  const href = await firstPracticeHref(page, "/yoga");
  if (!href) return false;
  await visit(page, href);
  await page.getByRole("button", { name: "Save to Favorites" }).click();
  await expect(page.getByRole("button", { name: "Saved to Favorites" })).toBeVisible();
  await page.getByRole("button", { name: "Add to Routine" }).click();
  await expect(page.getByRole("button", { name: "Added to Routine" })).toBeVisible();
  return true;
}

type Screen = {
  name: string;
  /** Opens the screen. Returns false when it cannot be reached with the current content. */
  open: (page: Page) => Promise<boolean>;
};

const SCREENS: Screen[] = [
  {
    name: "Home",
    open: async (page) => {
      await visit(page, "/");
      return true;
    },
  },
  ...LIBRARIES.map((library) => ({
    name: `${library.label} library`,
    open: async (page: Page) => {
      await visit(page, library.path);
      await expect(
        page.getByRole("heading", { level: 1, name: library.label, exact: true }),
      ).toBeVisible();
      return true;
    },
  })),
  {
    name: "Yoga library with active filters",
    open: async (page) => {
      await visit(page, "/yoga");
      const difficulty = page.getByRole("combobox", { name: "Difficulty" });
      if ((await difficulty.count()) === 0) return false;
      const values = await difficulty
        .locator("option")
        .evaluateAll((options) =>
          options.map((option) => (option as HTMLOptionElement).value).filter(Boolean),
        );
      if (values.length === 0) return false;
      await difficulty.selectOption(values[0]);
      await page.getByRole("searchbox", { name: "Search Yoga" }).fill("a");
      await expect(page.getByRole("button", { name: "Clear all" })).toBeVisible();
      return true;
    },
  },
  {
    name: "Yoga library with no results",
    open: async (page) => {
      await visit(page, "/yoga");
      const search = page.getByRole("searchbox", { name: "Search Yoga" });
      if ((await search.count()) === 0) return false;
      await search.fill("zzqxnomatch");
      await expect(page.getByRole("button", { name: "Clear search and filters" })).toBeVisible();
      return true;
    },
  },
  ...LIBRARIES.map((library) => ({
    name: `${library.label} practice details`,
    open: async (page: Page) => {
      const href = await firstPracticeHref(page, library.path);
      if (!href) return false;
      await visit(page, href);
      await expect(page.getByRole("heading", { name: "Safety & Caution" })).toBeVisible();
      return true;
    },
  })),
  ...LIBRARIES.map((library) => ({
    name: `${library.label} practice not found`,
    open: async (page: Page) => {
      await visit(page, `${library.path}/Not_A_Practice`);
      await expect(
        page.getByRole("heading", { level: 1, name: "Practice not found" }),
      ).toBeVisible();
      return true;
    },
  })),
  {
    name: "Page not found",
    open: async (page) => {
      await visit(page, "/this-page-does-not-exist");
      await expect(page.getByRole("heading", { level: 1, name: "Page not found" })).toBeVisible();
      return true;
    },
  },
  {
    name: "Favorites empty",
    open: async (page) => {
      await visit(page, "/favorites");
      await expect(page.getByRole("heading", { name: "No Favorites yet" })).toBeVisible();
      return true;
    },
  },
  {
    name: "Routine empty",
    open: async (page) => {
      await visit(page, "/routine");
      await expect(page.getByRole("heading", { name: "Your Routine is empty" })).toBeVisible();
      return true;
    },
  },
  {
    name: "Favorites with a saved practice",
    open: async (page) => {
      if (!(await saveFirstPractice(page))) return false;
      await visit(page, "/favorites");
      await expect(page.getByRole("list", { name: "Saved practices" })).toBeVisible();
      return true;
    },
  },
  {
    name: "Routine with a practice",
    open: async (page) => {
      if (!(await saveFirstPractice(page))) return false;
      await visit(page, "/routine");
      await expect(page.getByRole("list", { name: "Practices in your Routine" })).toBeVisible();
      return true;
    },
  },
];

for (const viewport of WIDTHS) {
  test.describe(`${viewport.width}px`, () => {
    test.use({ viewport: { width: viewport.width, height: viewport.height } });

    for (const screen of SCREENS) {
      test(`${screen.name}: ${viewport.axe ? "axe and " : ""}no horizontal overflow`, async ({
        page,
      }, testInfo) => {
        test.skip(!(await screen.open(page)), "no practices to show with the current content");
        await expectNoHorizontalOverflow(page);
        if (viewport.axe) await expectNoSeriousAxeViolations(page, testInfo);
      });
    }

    if (viewport.width < 768) {
      test("open small-screen menu: axe and no horizontal overflow", async ({ page }, testInfo) => {
        await visit(page, "/");
        await page.getByRole("button", { name: "Menu" }).click();
        await expect(page.getByRole("navigation", { name: "Primary" })).toBeVisible();
        await expectNoHorizontalOverflow(page);
        if (viewport.axe) await expectNoSeriousAxeViolations(page, testInfo);
      });
    }
  });
}

test.describe("small-screen menu focus", () => {
  test.use({ viewport: { width: 375, height: 812 } });

  test("closes when keyboard focus leaves the menu", async ({ page }) => {
    await visit(page, "/");
    const toggle = page.getByRole("button", { name: "Menu" });
    await toggle.focus();
    await page.keyboard.press("Enter");
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    // Tab through the six links and out of the menu.
    for (let i = 0; i < 7; i += 1) await page.keyboard.press("Tab");
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await expect(page.getByRole("navigation", { name: "Primary" })).toBeHidden();
  });

  test("Escape closes the menu and returns focus to the Menu button", async ({ page }) => {
    await visit(page, "/");
    const toggle = page.getByRole("button", { name: "Menu" });
    await toggle.click();
    await page
      .getByRole("navigation", { name: "Primary" })
      .getByRole("link", { name: "Yoga" })
      .focus();
    await page.keyboard.press("Escape");
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await expect(toggle).toBeFocused();
  });
});

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });

  for (const path of ["/", "/yoga", "/favorites"]) {
    test(`${path} runs no animations or transitions`, async ({ page }) => {
      await visit(page, path);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      const running = await page.evaluate(
        () =>
          document.getAnimations().filter((animation) => {
            const target = (animation.effect as KeyframeEffect | null)?.target;
            return target instanceof Element && target.closest("body > :not(nextjs-portal)");
          }).length,
      );
      expect(running).toBe(0);
      const transitions = await page.evaluate(() =>
        Array.from(document.querySelectorAll("a, button, article"))
          .map((element) => getComputedStyle(element).transitionDuration)
          .filter((duration) => duration.split(",").some((part) => parseFloat(part) > 0)),
      );
      expect(transitions).toEqual([]);
    });
  }
});
