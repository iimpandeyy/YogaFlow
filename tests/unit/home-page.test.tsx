import { render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import HomePage from "@/app/page";
import { listPractices, type Practice, type PracticeType } from "@/lib/content";

vi.mock("@/lib/content", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/lib/content")>()),
  listPractices: vi.fn(),
}));

vi.mock("next/server", () => ({ connection: vi.fn(async () => {}) }));

const listPracticesMock = vi.mocked(listPractices);

/** Library sizes the mocked data-access layer reports; only the length is read on Home. */
const SIZES: Record<PracticeType, number> = { Yoga: 30, Breathwork: 1, Meditation: 4 };

function succeedFor(type: PracticeType) {
  return { ok: true as const, data: Array.from({ length: SIZES[type] }, () => ({}) as Practice) };
}

async function renderHome() {
  return render(<HomePage />);
}

beforeEach(() => {
  listPracticesMock.mockReset();
  listPracticesMock.mockImplementation(async (type) => succeedFor(type));
});

describe("Home page", () => {
  it("renders the YogaFlow heading", async () => {
    await renderHome();
    expect(screen.getByRole("heading", { level: 1, name: "YogaFlow" })).toBeInTheDocument();
  });

  it("offers entry points to Yoga, Breathwork, and Meditation", async () => {
    await renderHome();
    const section = screen.getByRole("region", { name: "Explore practices" });
    for (const [label, href] of [
      ["Yoga", "/yoga"],
      ["Breathwork", "/breathwork"],
      ["Meditation", "/meditation"],
    ]) {
      expect(
        within(section).getByRole("link", { name: new RegExp(`^${label}\\b`) }),
      ).toHaveAttribute("href", href);
    }
  });

  it("offers access to Favorites and Routine", async () => {
    await renderHome();
    const section = screen.getByRole("region", { name: "Your saved practices" });
    expect(within(section).getByRole("link", { name: /^Favorites\b/ })).toHaveAttribute(
      "href",
      "/favorites",
    );
    expect(within(section).getByRole("link", { name: /^Routine\b/ })).toHaveAttribute(
      "href",
      "/routine",
    );
  });

  it("shows the decorative, art-directed hero image from the two cropped WebP files", async () => {
    const { container } = await renderHome();
    const pictures = container.querySelectorAll("picture");
    expect(pictures).toHaveLength(1);
    const source = pictures[0].querySelector("source");
    expect(source).toHaveAttribute("media", "(min-width: 768px)");
    expect(source?.getAttribute("srcset")).toContain("home-hero-desktop.webp");
    const img = pictures[0].querySelector("img");
    expect(img).toHaveAttribute("alt", "");
    expect(img?.getAttribute("src")).toContain("home-hero-mobile.webp");
    expect(img).toHaveAttribute("loading", "eager");
    expect(img).toHaveAttribute("width", "941");
    expect(img).toHaveAttribute("height", "774");
    // The former SVG collage is gone; the category cards keep their SVG illustrations.
    const svgImages = [...container.querySelectorAll("img")].filter((el) =>
      (el.getAttribute("src") ?? "").includes(".svg"),
    );
    expect(svgImages).toHaveLength(3);
  });

  it("has no sign-in, profile, or social entry", async () => {
    await renderHome();
    expect(
      screen.queryByRole("link", { name: /sign in|log in|sign up|profile|account|share/i }),
    ).toBeNull();
  });

  it("shows the AI-generated visual label on decorative images without adding it to link names", async () => {
    await renderHome();
    // Hero image (one label) plus one per practice-area card.
    const labels = screen.getAllByText("AI-generated visual");
    expect(labels).toHaveLength(4);
    for (const label of labels) {
      expect(label).toBeVisible();
      expect(label.closest('[aria-hidden="true"]')).not.toBeNull();
    }
    for (const link of screen.getAllByRole("link")) {
      expect(link).not.toHaveAccessibleName(/AI-generated visual/);
    }
  });

  it("explains that Favorites and the Routine are kept in this browser only", async () => {
    await renderHome();
    expect(
      within(screen.getByRole("region", { name: "Your saved practices" })).getByText(
        "Save practices you like and build a simple Routine in the order you add them. Both are kept in this browser only.",
      ),
    ).toBeInTheDocument();
  });
});
