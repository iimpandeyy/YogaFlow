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
    const section = screen.getByRole("region", { name: "Explore Practices" });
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

  it("offers access to Favorites, Routine, and Yoga search from the routine section", async () => {
    await renderHome();
    const section = screen.getByRole("region", { name: "Build Your Wellness Routine" });
    expect(within(section).getByRole("link", { name: "Save Favorites" })).toHaveAttribute(
      "href",
      "/favorites",
    );
    expect(within(section).getByRole("link", { name: "Build your Routine" })).toHaveAttribute(
      "href",
      "/routine",
    );
    expect(within(section).getByRole("link", { name: "Search & Filter" })).toHaveAttribute(
      "href",
      "/yoga",
    );
    expect(within(section).getByRole("link", { name: "View My Routine" })).toHaveAttribute(
      "href",
      "/routine",
    );
    // Only features that exist: no progress tracking is offered.
    expect(section).not.toHaveTextContent(/track|progress/i);
  });

  it("shows the Routine preview as one labelled example image, not a working list", async () => {
    await renderHome();
    const preview = screen.getByRole("img", { name: /^Example Routine: 1\. Mountain Pose/ });
    expect(preview).toBeInTheDocument();
    expect(screen.getByText(/^Example\. Your Routine shows the practices you add/)).toBeVisible();
  });

  it("leads the hero with one primary action to the Yoga library and the library links", async () => {
    await renderHome();
    const hero = screen.getByRole("region", { name: "YogaFlow" });
    expect(within(hero).getByRole("link", { name: "Start Your Practice" })).toHaveAttribute(
      "href",
      "/yoga",
    );
    // The counts stream in (covered in home-page-counts.test.tsx).
    expect(within(hero).getByRole("link", { name: /^Breathwork\b/ })).toHaveAttribute(
      "href",
      "/breathwork",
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
    // One full-bleed scene: covers the hero without stretching (object-cover keeps the ratio).
    expect(img).toHaveClass("object-cover");
    expect(img).toHaveAttribute("width", "1122");
    expect(img).toHaveAttribute("height", "1402");
    // No SVG illustration remains on Home: the category cards use the practices' WebP images.
    const images = [...container.querySelectorAll("img")].map((el) => el.getAttribute("src") ?? "");
    expect(images.filter((src) => src.includes(".svg"))).toHaveLength(0);
    for (const slug of ["warrior-ii", "belly-breathing", "breath-awareness-meditation"]) {
      expect(images.some((src) => src.includes(`${slug}.webp`))).toBe(true);
    }
  });

  it("has no sign-in, profile, or social entry", async () => {
    await renderHome();
    expect(
      screen.queryByRole("link", { name: /sign in|log in|sign up|profile|account|share/i }),
    ).toBeNull();
  });

  it("shows no AI-generated visual badge on the hero or practice-area images (owner decision 2026-12-09)", async () => {
    await renderHome();
    expect(screen.queryByText("AI-generated visual")).toBeNull();
  });

  it("explains that Favorites and the Routine are kept in this browser only", async () => {
    await renderHome();
    expect(
      within(screen.getByRole("region", { name: "Build Your Wellness Routine" })).getByText(
        "Favorites and your Routine are kept in this browser only.",
      ),
    ).toBeInTheDocument();
  });
});
