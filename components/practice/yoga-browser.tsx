"use client";

import { useId, useRef, useState } from "react";
import { focusRing } from "@/components/layout/focus-ring";
import type { BodyFocus, Difficulty, Practice } from "@/lib/content";
// Imported from the pure module directly so the client bundle never pulls in the Supabase reader.
import {
  EMPTY_YOGA_FILTERS,
  availableBodyFocus,
  availableDifficulties,
  filterPractices,
  hasActiveFilters,
  resultCountLabel,
  searchTerms,
  type YogaFilters,
} from "@/lib/content/search";
import { PracticeGrid } from "./practice-library";

type YogaBrowserProps = {
  /** Every Yoga practice from the data-access layer, in its order. Never empty here. */
  practices: readonly Practice[];
  basePath: string;
  selectHint?: string;
};

const controlClass = `block w-full min-w-0 rounded-md border border-slate-500 bg-white px-3 py-2 text-base text-slate-900 placeholder:text-slate-600 ${focusRing}`;
const buttonClass = `inline-flex items-center gap-1.5 rounded-md border border-slate-500 bg-white px-3 py-1.5 text-sm font-medium text-slate-900 hover:bg-slate-100 ${focusRing}`;

/**
 * A chip's accessible name is "Remove " + its visible label, so the visible text is contained
 * unbroken in the name (WCAG 2.5.3 Label in Name).
 */
type ActiveFilter = { key: keyof YogaFilters; label: string };

function activeFilterList(filters: YogaFilters): ActiveFilter[] {
  const list: ActiveFilter[] = [];
  if (searchTerms(filters.query).length > 0) {
    list.push({ key: "query", label: `Search: “${filters.query.trim()}”` });
  }
  if (filters.difficulty) {
    list.push({ key: "difficulty", label: `Difficulty: ${filters.difficulty}` });
  }
  if (filters.bodyFocus) {
    list.push({ key: "bodyFocus", label: `Body focus: ${filters.bodyFocus}` });
  }
  return list;
}

/** No-results copy that matches what is active: a search, filters, or both. */
function noResultsCopy(filters: YogaFilters, total: number) {
  const hasQuery = searchTerms(filters.query).length > 0;
  const hasFilter = filters.difficulty !== null || filters.bodyFocus !== null;
  const what = hasQuery && hasFilter ? "search and filters" : hasQuery ? "search" : "filters";
  const tryAgain = hasQuery ? "Try a different word" : "Try a different filter";
  const all = total === 1 ? "the 1 practice" : `all ${total} practices`;
  return {
    title: `No Yoga practices match your ${what}`,
    message: `${tryAgain}, or clear your search and filters to see ${all}.`,
  };
}

/**
 * Yoga Library search and filters (Issue #12; US-02, US-03; SDD §6.3 refinement 1).
 *
 * Filters the already-loaded Yoga list in the browser: no extra requests, no external search
 * service. Search (title + summary, case-insensitive) and the difficulty and body-focus filters
 * combine with AND. Filter options show only values present in the data, in the approved order.
 *
 * - The result count is always visible and is announced politely when it changes.
 * - Active search and filters are listed as text chips, each with its own remove button, plus
 *   "Clear all"; meaning never depends on color.
 * - With no matches, a no-results state offers a one-step recovery.
 * - After a chip, Clear all, or the recovery action removes state, focus moves to the search field
 *   so keyboard users are never left on a removed control.
 */
export function YogaBrowser({ practices, basePath, selectHint }: YogaBrowserProps) {
  const [filters, setFilters] = useState<YogaFilters>(EMPTY_YOGA_FILTERS);
  const searchRef = useRef<HTMLInputElement>(null);
  const ids = {
    search: useId(),
    difficulty: useId(),
    bodyFocus: useId(),
    results: useId(),
  };

  const difficulties = availableDifficulties(practices);
  const bodyFocusValues = availableBodyFocus(practices);
  const shown = filterPractices(practices, filters);
  const active = activeFilterList(filters);
  const filtered = hasActiveFilters(filters);
  const noResults = noResultsCopy(filters, practices.length);

  function update(change: Partial<YogaFilters>) {
    setFilters((current) => ({ ...current, ...change }));
  }

  function clearOne(key: keyof YogaFilters) {
    update({ [key]: key === "query" ? "" : null });
    searchRef.current?.focus();
  }

  function clearAll() {
    setFilters(EMPTY_YOGA_FILTERS);
    searchRef.current?.focus();
  }

  return (
    <div data-yoga-browser>
      <form
        role="search"
        aria-label="Search and filter Yoga practices"
        onSubmit={(event) => event.preventDefault()}
        className="grid gap-4 rounded-lg border border-slate-300 bg-slate-50 p-4 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr]"
      >
        <div className="min-w-0 sm:col-span-2 lg:col-span-1">
          <label htmlFor={ids.search} className="block text-sm font-medium text-slate-900">
            Search Yoga
          </label>
          <input
            ref={searchRef}
            id={ids.search}
            type="search"
            value={filters.query}
            onChange={(event) => update({ query: event.target.value })}
            placeholder="Search by name or keyword"
            autoComplete="off"
            aria-controls={ids.results}
            className={`mt-1 ${controlClass}`}
          />
        </div>
        <div className="min-w-0">
          <label htmlFor={ids.difficulty} className="block text-sm font-medium text-slate-900">
            Difficulty
          </label>
          <select
            id={ids.difficulty}
            value={filters.difficulty ?? ""}
            onChange={(event) =>
              update({ difficulty: (event.target.value || null) as Difficulty | null })
            }
            aria-controls={ids.results}
            className={`mt-1 ${controlClass}`}
          >
            <option value="">All difficulties</option>
            {difficulties.map((level) => (
              <option key={level} value={level}>
                {level}
              </option>
            ))}
          </select>
        </div>
        <div className="min-w-0">
          <label htmlFor={ids.bodyFocus} className="block text-sm font-medium text-slate-900">
            Body focus
          </label>
          <select
            id={ids.bodyFocus}
            value={filters.bodyFocus ?? ""}
            onChange={(event) =>
              update({ bodyFocus: (event.target.value || null) as BodyFocus | null })
            }
            aria-controls={ids.results}
            className={`mt-1 ${controlClass}`}
          >
            <option value="">All body focus areas</option>
            {bodyFocusValues.map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
        </div>
      </form>

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
        <p
          role="status"
          aria-live="polite"
          data-result-count
          className="font-medium text-slate-900"
        >
          {resultCountLabel(shown.length, practices.length)}
        </p>
        {filtered ? (
          <button type="button" onClick={clearAll} className={buttonClass}>
            Clear all
          </button>
        ) : null}
      </div>

      {active.length > 0 ? (
        <div className="mt-3">
          <ul aria-label="Active search and filters" className="flex flex-wrap gap-2">
            {active.map((item) => (
              <li key={item.key} className="min-w-0">
                <button
                  type="button"
                  onClick={() => clearOne(item.key)}
                  aria-label={`Remove ${item.label}`}
                  className={`inline-flex max-w-full items-center gap-2 rounded-full border border-teal-800 bg-white py-1 pr-2 pl-3 text-sm font-medium text-teal-950 hover:bg-teal-50 ${focusRing}`}
                >
                  <span className="min-w-0 break-words">{item.label}</span>
                  <svg
                    aria-hidden="true"
                    focusable="false"
                    viewBox="0 0 20 20"
                    className="h-4 w-4 shrink-0"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  >
                    <path d="M6 6l8 8M14 6l-8 8" />
                  </svg>
                </button>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div id={ids.results} className="mt-6">
        {shown.length > 0 ? (
          <>
            {selectHint ? <p className="mb-4 text-slate-700">{selectHint}</p> : null}
            <PracticeGrid practices={shown} basePath={basePath} />
          </>
        ) : (
          <div
            data-state="no-results"
            className="rounded-lg border border-dashed border-slate-400 px-4 py-8 text-center sm:px-6"
          >
            <h2 className="text-lg font-semibold break-words text-slate-900">{noResults.title}</h2>
            <p className="mt-2 break-words text-slate-700">{noResults.message}</p>
            <button type="button" onClick={clearAll} className={`mt-4 ${buttonClass} text-base`}>
              Clear search and filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
