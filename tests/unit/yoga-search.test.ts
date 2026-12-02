import { describe, expect, it } from "vitest";
import {
  EMPTY_YOGA_FILTERS,
  availableBodyFocus,
  availableDifficulties,
  filterPractices,
  hasActiveFilters,
  matchesQuery,
  normalizeSearchText,
  resultCountLabel,
  searchTerms,
  type Practice,
} from "@/lib/content";
import { mapPracticeRow } from "@/lib/content/mapping";
import type { PracticeRow } from "@/lib/content/types";
import { yogaRow } from "../fixtures/practice-rows";

function practice(overrides: Partial<PracticeRow>): Practice {
  const mapped = mapPracticeRow({ ...yogaRow, ...overrides });
  if (!mapped) throw new Error("fixture does not match the content contract");
  return mapped;
}

const mountain = practice({
  slug: "mountain",
  title: "Mountain Pose",
  summary: "A steady standing pose that builds awareness of posture and balance.",
  difficulty: "Beginner",
  body_focus: ["Full Body"],
});
const childs = practice({
  slug: "childs",
  title: "Child's Pose",
  summary: "A gentle resting pose that folds the body forward over the knees.",
  difficulty: "Beginner",
  body_focus: ["Back", "Hips"],
});
const plank = practice({
  slug: "plank",
  title: "Plank Pose",
  summary: "A strength-building pose that holds the body in one long line.",
  difficulty: "Intermediate",
  body_focus: ["Core", "Shoulders"],
});
const ALL = [mountain, childs, plank];

describe("normalizeSearchText / searchTerms", () => {
  it("lowercases, strips accents, and collapses whitespace", () => {
    expect(normalizeSearchText("  Ásana   POSE ")).toBe("asana pose");
  });

  it("returns no terms for a blank query", () => {
    expect(searchTerms("   ")).toEqual([]);
    expect(searchTerms("Rest  pose")).toEqual(["rest", "pose"]);
  });
});

describe("matchesQuery", () => {
  it("matches the title case-insensitively", () => {
    expect(matchesQuery(plank, "PLANK")).toBe(true);
    expect(matchesQuery(plank, "plAnk pOSE")).toBe(true);
  });

  it("matches keywords in the summary", () => {
    expect(matchesQuery(childs, "resting")).toBe(true);
    expect(matchesQuery(mountain, "balance")).toBe(true);
  });

  it("requires every word to match (AND across words)", () => {
    expect(matchesQuery(childs, "gentle knees")).toBe(true);
    expect(matchesQuery(childs, "gentle strength")).toBe(false);
  });

  it("does not search body focus, difficulty, or instructions", () => {
    expect(matchesQuery(plank, "Intermediate")).toBe(false);
    expect(matchesQuery(plank, "Shoulders")).toBe(false);
    expect(matchesQuery(plank, "Step one")).toBe(false);
  });

  it("treats a blank query as matching everything", () => {
    expect(matchesQuery(plank, "")).toBe(true);
  });
});

describe("filterPractices", () => {
  it("returns the full list, in order, when nothing is active", () => {
    expect(filterPractices(ALL, EMPTY_YOGA_FILTERS)).toEqual(ALL);
  });

  it("filters by difficulty", () => {
    expect(filterPractices(ALL, { ...EMPTY_YOGA_FILTERS, difficulty: "Beginner" })).toEqual([
      mountain,
      childs,
    ]);
  });

  it("filters by body focus when the practice has that value among several", () => {
    expect(filterPractices(ALL, { ...EMPTY_YOGA_FILTERS, bodyFocus: "Hips" })).toEqual([childs]);
  });

  it("combines search and both filters with AND", () => {
    expect(
      filterPractices(ALL, { query: "pose", difficulty: "Beginner", bodyFocus: "Back" }),
    ).toEqual([childs]);
    expect(
      filterPractices(ALL, { query: "plank", difficulty: "Beginner", bodyFocus: null }),
    ).toEqual([]);
  });

  it("returns an empty list for a non-matching term", () => {
    expect(filterPractices(ALL, { ...EMPTY_YOGA_FILTERS, query: "zzz" })).toEqual([]);
  });

  it("restores the full list once filters are cleared", () => {
    const narrowed = filterPractices(ALL, { query: "plank", difficulty: null, bodyFocus: null });
    expect(narrowed).toHaveLength(1);
    expect(filterPractices(ALL, EMPTY_YOGA_FILTERS)).toEqual(ALL);
  });
});

describe("filter options", () => {
  it("lists only difficulty levels present, in vocabulary order", () => {
    expect(availableDifficulties([plank, mountain])).toEqual(["Beginner", "Intermediate"]);
  });

  it("lists only body focus values present, in vocabulary order", () => {
    expect(availableBodyFocus(ALL)).toEqual(["Full Body", "Back", "Hips", "Shoulders", "Core"]);
  });
});

describe("hasActiveFilters / resultCountLabel", () => {
  it("ignores a whitespace-only query", () => {
    expect(hasActiveFilters({ ...EMPTY_YOGA_FILTERS, query: "  " })).toBe(false);
    expect(hasActiveFilters({ ...EMPTY_YOGA_FILTERS, bodyFocus: "Core" })).toBe(true);
  });

  it("labels the count with singular and plural forms", () => {
    expect(resultCountLabel(6, 6)).toBe("6 practices");
    expect(resultCountLabel(1, 1)).toBe("1 practice");
    expect(resultCountLabel(1, 6)).toBe("Showing 1 of 6 practices");
    expect(resultCountLabel(0, 6)).toBe("Showing 0 of 6 practices");
  });
});
