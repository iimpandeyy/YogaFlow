"use client";

import { useId, useRef, useState } from "react";
import { focusRing } from "@/components/layout/focus-ring";
import { SearchIcon } from "@/components/layout/icons";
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
import { MistHills } from "./yoga-decor";

type YogaBrowserProps = {
  /** Every Yoga practice from the data-access layer, in its order. Never empty here. */
  practices: readonly Practice[];
  basePath: string;
  selectHint?: string;
};

const controlClass = `block h-12 w-full min-w-0 rounded-full border border-field bg-[#f8f3e9] px-4 text-base text-ink transition-[border-color,background-color,box-shadow] duration-200 placeholder:text-muted hover:border-sage-700 hover:bg-white focus-visible:bg-white ${focusRing}`;
/** Native select with its own chevron (the select keeps its label, value, and keyboard behaviour). */
const selectClass = `${controlClass} cursor-pointer appearance-none pr-11`;
const buttonClass = `inline-flex min-h-9 items-center gap-1.5 rounded-full border border-field bg-white px-4 py-1.5 text-sm font-semibold text-ink transition-colors duration-200 hover:border-sage-700 hover:bg-sage-50 ${focusRing}`;
const labelClass = "block text-sm font-semibold text-forest-900";
/** Quick filter chip: a toggle (aria-pressed) for one existing difficulty or body-focus value. */
const chipOn =
  "border-forest-900 bg-forest-900 font-semibold text-white shadow-[0_6px_16px_-8px_rgb(13_31_25/0.9)]";
const chipOff =
  "border-sage-200 bg-[#f4efe4] text-forest-900 hover:border-sage-600 hover:bg-sage-50";

/** Shown on a pressed chip, so its state never depends on color alone. */
function ChipCheck() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="-ml-0.5 h-3.5 w-3.5 shrink-0 text-gold-300"
    >
      <path d="m3.5 8.5 3 3 6-7" />
    </svg>
  );
}
const quickChipClass = `inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-full border px-4 py-1.5 text-sm font-medium transition-[background-color,border-color,color,box-shadow] duration-200 ${focusRing}`;

function SelectChevron() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="pointer-events-none absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2 text-muted"
    >
      <path d="m5 7.5 5 5 5-5" />
    </svg>
  );
}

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
        className="mx-auto grid gap-4 rounded-[1.75rem] border border-gold-300/60 bg-[#fdfaf4]/95 p-4 shadow-[0_18px_40px_-24px_rgb(13_31_25/0.28),0_2px_6px_rgb(120_90_40/0.06)] backdrop-blur-sm sm:grid-cols-2 sm:gap-5 sm:p-5 lg:w-[86%] lg:grid-cols-[minmax(0,1.6fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] lg:gap-6 lg:rounded-[2rem] lg:px-8 lg:py-5"
      >
        <div className="min-w-0 sm:col-span-2 lg:col-span-1">
          <label htmlFor={ids.search} className={labelClass}>
            Search Yoga
          </label>
          <div className="relative mt-1.5">
            <SearchIcon className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-muted" />
            <input
              ref={searchRef}
              id={ids.search}
              type="search"
              value={filters.query}
              onChange={(event) => update({ query: event.target.value })}
              placeholder="Search by name or keyword"
              autoComplete="off"
              aria-controls={ids.results}
              className={`pl-12 ${controlClass}`}
            />
          </div>
        </div>
        <span aria-hidden="true" className="hidden w-px self-stretch bg-sand-200 lg:block" />
        <div className="min-w-0">
          <label htmlFor={ids.difficulty} className={labelClass}>
            Difficulty
          </label>
          <div className="relative mt-1.5">
            <select
              id={ids.difficulty}
              value={filters.difficulty ?? ""}
              onChange={(event) =>
                update({ difficulty: (event.target.value || null) as Difficulty | null })
              }
              aria-controls={ids.results}
              className={selectClass}
            >
              <option value="">All difficulties</option>
              {difficulties.map((level) => (
                <option key={level} value={level}>
                  {level}
                </option>
              ))}
            </select>
            <SelectChevron />
          </div>
        </div>
        <span aria-hidden="true" className="hidden w-px self-stretch bg-sand-200 lg:block" />
        <div className="min-w-0">
          <label htmlFor={ids.bodyFocus} className={labelClass}>
            Body focus
          </label>
          <div className="relative mt-1.5">
            <select
              id={ids.bodyFocus}
              value={filters.bodyFocus ?? ""}
              onChange={(event) =>
                update({ bodyFocus: (event.target.value || null) as BodyFocus | null })
              }
              aria-controls={ids.results}
              className={selectClass}
            >
              <option value="">All body focus areas</option>
              {bodyFocusValues.map((value) => (
                <option key={value} value={value}>
                  {value}
                </option>
              ))}
            </select>
            <SelectChevron />
          </div>
        </div>
      </form>

      <div
        role="group"
        aria-label="Quick filters"
        className="-mx-4 mt-5 flex items-center gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0 lg:mt-6 lg:px-1"
      >
        {difficulties.map((level) => {
          const pressed = filters.difficulty === level;
          return (
            <button
              key={level}
              type="button"
              aria-pressed={pressed}
              onClick={() => update({ difficulty: pressed ? null : level })}
              className={`${quickChipClass} ${pressed ? chipOn : chipOff}`}
            >
              {pressed ? <ChipCheck /> : null}
              {level}
            </button>
          );
        })}
        {bodyFocusValues.map((value) => {
          const pressed = filters.bodyFocus === value;
          return (
            <button
              key={value}
              type="button"
              aria-pressed={pressed}
              onClick={() => update({ bodyFocus: pressed ? null : value })}
              className={`${quickChipClass} ${pressed ? chipOn : chipOff}`}
            >
              {pressed ? <ChipCheck /> : null}
              {value}
            </button>
          );
        })}
      </div>

      <div className="relative isolate mt-7 flex flex-wrap items-end gap-x-4 gap-y-2 lg:mt-8 lg:px-1">
        <MistHills className="absolute -top-10 right-0 -z-10 hidden h-36 w-[60%] sm:block lg:-top-24 lg:h-48" />
        <div className="min-w-0">
          {/* Text stays "30 practices" for assistive tech; unfiltered it is shown title-cased. */}
          <p
            role="status"
            aria-live="polite"
            data-result-count
            className={`flex flex-wrap items-center gap-x-6 font-serif text-3xl font-semibold tracking-tight text-forest-900 sm:text-[2.6rem] sm:leading-tight ${filtered ? "" : "capitalize"}`}
          >
            {resultCountLabel(shown.length, practices.length)}
            <span
              aria-hidden="true"
              className="hidden h-px w-28 bg-gradient-to-r from-gold-400 to-transparent sm:inline-block"
            />
          </p>
          {selectHint && shown.length > 0 ? (
            <p className="mt-1 text-lg text-ink">{selectHint}</p>
          ) : null}
        </div>
        {filtered ? (
          <button type="button" onClick={clearAll} className={buttonClass}>
            Clear all
          </button>
        ) : null}
      </div>

      {active.length > 0 ? (
        <div className="mt-3">
          <ul role="list" aria-label="Active search and filters" className="flex flex-wrap gap-2">
            {active.map((item) => (
              <li key={item.key} className="min-w-0">
                <button
                  type="button"
                  onClick={() => clearOne(item.key)}
                  aria-label={`Remove ${item.label}`}
                  className={`inline-flex min-h-9 max-w-full items-center gap-2 rounded-full border border-sage-200 bg-sage-50 py-1 pr-2.5 pl-3.5 text-sm font-semibold text-sage-800 transition-colors duration-150 hover:border-sage-700 hover:bg-sage-100 ${focusRing}`}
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

      <div id={ids.results} className="mt-6 lg:mt-7">
        {shown.length > 0 ? (
          <>
            <PracticeGrid practices={shown} basePath={basePath} variant="feature" />
          </>
        ) : (
          <div
            data-state="no-results"
            className="rounded-2xl border border-dashed border-field bg-white px-5 py-10 text-center sm:px-8"
          >
            <h2 className="font-serif text-2xl font-semibold break-words text-ink">
              {noResults.title}
            </h2>
            <p className="mx-auto mt-2 max-w-prose break-words text-muted">{noResults.message}</p>
            <button type="button" onClick={clearAll} className={`mt-4 ${buttonClass} text-base`}>
              Clear search and filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
