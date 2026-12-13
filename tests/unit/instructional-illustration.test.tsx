import { render, screen } from "@testing-library/react";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { FavoriteCard } from "@/components/favorites/favorite-card";
import { PracticeCard } from "@/components/practice/practice-card";
import { RoutineCard } from "@/components/routine/routine-card";
import { PracticeDetailLayout } from "@/components/practice/practice-detail-layout";
import { instructionalIllustration } from "@/lib/content/instructional-illustrations";
import { mapPracticeRow } from "@/lib/content/mapping";
import type { Practice, PracticeRow } from "@/lib/content/types";

/**
 * Owner decision 2026-12-13: where a practice photo conflicts with its safety instructions, the
 * photo is decorative and the original illustration shows the position with the steps.
 */

// Vitest runs from the repository root.
const ROOT = process.cwd();
const seed = JSON.parse(
  readFileSync(join(ROOT, "supabase", "seed", "practices.json"), "utf8"),
) as PracticeRow[];
const practice = (slug: string): Practice => {
  const row = seed.find((r) => r.slug === slug);
  const mapped = row ? mapPracticeRow(row) : null;
  if (!mapped) throw new Error(`no practice ${slug}`);
  return mapped;
};

describe("instructional illustration (Tree Pose)", () => {
  const tree = practice("tree-pose");
  const illustration = instructionalIllustration("tree-pose");

  it("points at an existing repository illustration with alt text", () => {
    expect(illustration).toBeDefined();
    expect(illustration?.src).toMatch(/^\/images\/practices\/.+\.svg$/);
    expect(existsSync(join(ROOT, "public", illustration?.src ?? ""))).toBe(true);
    expect(illustration?.alt.trim()).not.toBe("");
  });

  it("makes the photo decorative and shows the illustration after the heading, before the steps", () => {
    const { container } = render(<PracticeDetailLayout practice={tree} />);
    const photo = container.querySelector('header img[src*="tree-pose.webp"]');
    expect(photo).not.toBeNull();
    expect(photo?.getAttribute("alt")).toBe("");

    const figure = container.querySelector('[data-slot="instructional-illustration"]');
    expect(figure).not.toBeNull();
    expect(screen.getByRole("img", { name: illustration?.alt })).toBeInTheDocument();

    const section = container.querySelector('[data-section="instructions"]');
    const list = section?.querySelector("ol");
    expect(section?.contains(figure)).toBe(true);
    expect(
      figure && list ? figure.compareDocumentPosition(list) & Node.DOCUMENT_POSITION_FOLLOWING : 0,
    ).toBeTruthy();
    // The safety text is unchanged.
    expect(tree.caution).toMatch(/Stop if you feel pain/);
    expect(tree.instructions.join(" ")).toMatch(/never on the knee/);
  });

  it("keeps the photo decorative on every card that shows it", () => {
    const cards = [
      <PracticeCard key="card" practice={tree} href="/yoga/tree-pose" />,
      <PracticeCard key="feature" practice={tree} href="/yoga/tree-pose" variant="feature" />,
      <FavoriteCard
        key="favorite"
        practice={tree}
        href="/yoga/tree-pose"
        onRemove={() => {}}
        removeRef={null}
      />,
      <RoutineCard key="routine" practice={tree} href="/yoga/tree-pose" />,
    ];
    for (const card of cards) {
      const { container, unmount } = render(card);
      const photos = container.querySelectorAll('img[src*="tree-pose.webp"]');
      expect(photos.length, String(card.key)).toBeGreaterThan(0);
      for (const photo of photos) expect(photo.getAttribute("alt"), String(card.key)).toBe("");
      unmount();
    }
  });

  it("leaves other practices unchanged", () => {
    const cobra = practice("cobra-pose");
    expect(instructionalIllustration("cobra-pose")).toBeUndefined();
    const { container } = render(<PracticeDetailLayout practice={cobra} />);
    expect(container.querySelector('[data-slot="instructional-illustration"]')).toBeNull();
    expect(container.querySelector("header img")?.getAttribute("alt")).toBe(cobra.image.alt);
  });
});
