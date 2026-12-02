import {
  BODY_FOCUS_VALUES,
  DIFFICULTY_LEVELS,
  type BodyFocus,
  type Difficulty,
  type Practice,
} from "./types";

/**
 * Yoga Library search and filter logic (Issue #12; US-02, US-03; SDD §6.3 refinement 1).
 *
 * Pure functions with no I/O, shared by the Yoga page and its tests.
 *
 * Searchable fields (owner decision, 2026-12-02): the practice **title** and **summary**. The
 * content model has no separate keyword field. Matching is case-insensitive and ignores accents and
 * extra whitespace. A multi-word query matches only when every word appears in the title or the
 * summary.
 *
 * Search, difficulty, and body focus combine with AND. An empty query or a null filter means "any".
 */

export type YogaFilters = {
  query: string;
  difficulty: Difficulty | null;
  bodyFocus: BodyFocus | null;
};

export const EMPTY_YOGA_FILTERS: YogaFilters = { query: "", difficulty: null, bodyFocus: null };

/** Lowercases, strips diacritics, and collapses whitespace so matching is forgiving. */
export function normalizeSearchText(value: string): string {
  return value.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/\s+/g, " ").trim();
}

/** The words of a query after normalization; empty when the query is blank. */
export function searchTerms(query: string): string[] {
  const normalized = normalizeSearchText(query);
  return normalized === "" ? [] : normalized.split(" ");
}

export function matchesQuery(practice: Practice, query: string): boolean {
  const terms = searchTerms(query);
  if (terms.length === 0) return true;
  const haystack = normalizeSearchText(`${practice.title} ${practice.summary}`);
  return terms.every((term) => haystack.includes(term));
}

/** Applies search and both filters together (AND), keeping the input order. */
export function filterPractices(practices: readonly Practice[], filters: YogaFilters): Practice[] {
  return practices.filter(
    (practice) =>
      matchesQuery(practice, filters.query) &&
      (filters.difficulty === null || practice.difficulty === filters.difficulty) &&
      (filters.bodyFocus === null || practice.bodyFocus.includes(filters.bodyFocus)),
  );
}

/** Difficulty levels present in the data, in the approved vocabulary order. */
export function availableDifficulties(practices: readonly Practice[]): Difficulty[] {
  const present = new Set(practices.map((practice) => practice.difficulty));
  return DIFFICULTY_LEVELS.filter((level) => present.has(level));
}

/** Body focus values present in the data, in the approved vocabulary order. */
export function availableBodyFocus(practices: readonly Practice[]): BodyFocus[] {
  const present = new Set(practices.flatMap((practice) => practice.bodyFocus));
  return BODY_FOCUS_VALUES.filter((value) => present.has(value));
}

export function hasActiveFilters(filters: YogaFilters): boolean {
  return (
    searchTerms(filters.query).length > 0 ||
    filters.difficulty !== null ||
    filters.bodyFocus !== null
  );
}

/** Visible result count, for example "6 practices" or "Showing 2 of 6 practices". */
export function resultCountLabel(shown: number, total: number): string {
  const noun = (count: number) => (count === 1 ? "practice" : "practices");
  if (shown === total) return `${total} ${noun(total)}`;
  return `Showing ${shown} of ${total} ${noun(total)}`;
}
