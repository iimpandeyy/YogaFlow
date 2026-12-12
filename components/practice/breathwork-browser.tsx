"use client";

import { useId, useRef, useState } from "react";
import { focusRing } from "@/components/layout/focus-ring";
import { SearchIcon } from "@/components/layout/icons";
import type { Practice } from "@/lib/content";
// Imported from the pure module directly so the client bundle never pulls in the Supabase reader.
import {
  EMPTY_YOGA_FILTERS,
  availableDifficulties,
  filterPractices,
  resultCountLabel,
  searchTerms,
} from "@/lib/content/search";
import { BreathworkCard } from "./breathwork-card";
import { LevelGlyph } from "./breathwork-decor";

type BreathworkBrowserProps = {
  /** Every Breathwork practice from the data-access layer, in its order. Never empty here. */
  practices: readonly Practice[];
  basePath: string;
  hint: string;
};

const buttonClass = `inline-flex min-h-9 items-center gap-1.5 rounded-full border border-field bg-white px-4 py-1.5 text-sm font-semibold text-ink transition-colors duration-200 hover:border-sage-700 hover:bg-sage-50 ${focusRing}`;

/**
 * Breathwork Library search (owner decision 2026-12-10): the same title/summary keyword search as
 * the Yoga Library (`filterPractices` with only a query), over the already-loaded list. No
 * filters: the level shown is a plain statement of the levels present in the data.
 *
 * - The result count is always visible and announced politely when it changes.
 * - With no matches, a no-results state offers a one-step recovery that returns focus to search.
 */
export function BreathworkBrowser({ practices, basePath, hint }: BreathworkBrowserProps) {
  const [query, setQuery] = useState("");
  const searchRef = useRef<HTMLInputElement>(null);
  const ids = { search: useId(), results: useId() };

  const shown = filterPractices(practices, { ...EMPTY_YOGA_FILTERS, query });
  const searching = searchTerms(query).length > 0;
  const levels = availableDifficulties(practices);

  function clear() {
    setQuery("");
    searchRef.current?.focus();
  }

  return (
    <div data-breathwork-browser>
      <form
        role="search"
        aria-label="Search Breathwork practices"
        onSubmit={(event) => event.preventDefault()}
        className="mx-auto flex flex-col gap-3 rounded-[1.5rem] border border-[#e5dfcd] bg-[#fcfaf5]/95 p-3 shadow-[0_18px_40px_-24px_rgb(20_59_47/0.3),0_2px_6px_rgb(120_90_40/0.05)] backdrop-blur-sm sm:flex-row sm:items-center sm:gap-4 sm:px-5 sm:py-3.5 lg:w-[86%] lg:rounded-[1.75rem] lg:px-6"
      >
        <div className="min-w-0 sm:w-[24rem] sm:max-w-[55%]">
          <label htmlFor={ids.search} className="sr-only">
            Search Breathwork
          </label>
          <div className="relative">
            <SearchIcon className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-[#173229]/60" />
            <input
              ref={searchRef}
              id={ids.search}
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search breathwork practices..."
              autoComplete="off"
              aria-controls={ids.results}
              className={`block h-11 w-full min-w-0 rounded-full border border-[#d9d6ca] bg-white px-4 pl-12 text-[0.9375rem] text-ink transition-[border-color,box-shadow] duration-200 placeholder:text-[#173229]/55 hover:border-sage-700 ${focusRing}`}
            />
          </div>
        </div>
        {levels.length > 0 ? (
          <>
            <span aria-hidden="true" className="hidden h-8 w-px bg-[#e5dfcd] sm:block" />
            <p className="flex flex-wrap items-center gap-2 text-sm font-medium text-[#173229]">
              Difficulty:
              {levels.map((level) => (
                <span
                  key={level}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#afc1aa] bg-[#dde8dd] px-3.5 py-1.5 font-semibold text-[#143b2f]"
                >
                  <LevelGlyph className="h-4 w-4" />
                  {level}
                </span>
              ))}
            </p>
          </>
        ) : null}
        {searching ? (
          <button type="button" onClick={clear} className={`${buttonClass} sm:ml-auto`}>
            Clear search
          </button>
        ) : null}
      </form>

      <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-1 lg:mt-8 lg:px-2">
        {/* Text stays "8 practices" for assistive tech; unsearched it is shown title-cased. */}
        <p
          role="status"
          aria-live="polite"
          data-result-count
          className={`font-serif text-4xl leading-tight font-semibold tracking-tight text-[#143b2f] sm:text-[2.6rem] ${searching ? "" : "capitalize"}`}
        >
          {resultCountLabel(shown.length, practices.length)}
        </p>
        {shown.length > 0 ? (
          <>
            <span aria-hidden="true" className="hidden h-8 w-px bg-gold-400/70 sm:block" />
            <p className="font-serif text-lg text-[#173229]/80 italic">{hint}</p>
          </>
        ) : null}
      </div>

      <div id={ids.results} className="mt-7 lg:mt-8">
        {shown.length > 0 ? (
          <ul
            role="list"
            className="grid auto-rows-fr gap-4 md:grid-cols-2 xl:grid-cols-3 xl:gap-5"
          >
            {shown.map((practice) => (
              <li key={practice.slug} className="min-w-0">
                <BreathworkCard practice={practice} href={`${basePath}/${practice.slug}`} />
              </li>
            ))}
          </ul>
        ) : (
          <div
            data-state="no-results"
            className="rounded-2xl border border-dashed border-field bg-white px-5 py-10 text-center sm:px-8"
          >
            <h2 className="font-serif text-2xl font-semibold break-words text-ink">
              No Breathwork practices match your search
            </h2>
            <p className="mx-auto mt-2 max-w-prose break-words text-muted">
              Try a different word, or clear your search to see{" "}
              {practices.length === 1 ? "the 1 practice" : `all ${practices.length} practices`}.
            </p>
            <button type="button" onClick={clear} className={`mt-4 ${buttonClass} text-base`}>
              Clear search
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
