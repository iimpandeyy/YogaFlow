"use client";

import { useEffect, useRef, useState } from "react";
import { focusRing } from "@/components/layout/focus-ring";
import { RoutineIcon, TrashIcon } from "@/components/layout/icons";
import { TYPE_ICON, typeTheme } from "@/components/practice/type-theme";
import { PracticeCard } from "@/components/practice/practice-card";
import { practiceDetailsHref } from "@/components/practice/practice-href";
import { EmptyState } from "@/components/states/empty-state";
import { FailureState } from "@/components/states/failure-state";
import { LoadingState } from "@/components/states/loading-state";
import { PRACTICE_TYPES, type Practice } from "@/lib/content";
import { resolveSavedPractices, useSavedPractices } from "@/lib/saved";

/**
 * Practice content for resolving Routine slugs. Only success or failure crosses the server →
 * client boundary; error details stay in the server log.
 */
export type RoutineContent = { ok: true; practices: Practice[] } | { ok: false };

/** Discovery paths offered from an empty Routine (US-08; SDD §6.3 refinement 3). */
const DISCOVERY_LINKS = [
  { href: "/yoga", label: "Browse Yoga" },
  { href: "/breathwork", label: "Browse Breathwork" },
  { href: "/meditation", label: "Browse Meditation" },
] as const;

/** Visible item count, for example "1 practice" or "3 practices". */
export function routineCountLabel(count: number): string {
  return `${count} ${count === 1 ? "practice" : "practices"}`;
}

/** Per-type breakdown in the approved type order, for example "2 Yoga · 1 Breathwork". */
export function routineBreakdown(items: readonly Pick<Practice, "type">[]) {
  return PRACTICE_TYPES.map((type) => ({
    type,
    count: items.filter((item) => item.type === type).length,
  })).filter((entry) => entry.count > 0);
}

/**
 * Summary card above the Routine list: the visible count (`data-routine-count`) and how many
 * practices of each type it holds. Each type is named in text; the icons are decorative.
 */
function RoutineSummary({ items }: { items: readonly Practice[] }) {
  const breakdown = routineBreakdown(items);
  return (
    <div className="flex flex-col gap-5 rounded-[1.5rem] border border-sand-200 bg-white p-5 shadow-card sm:flex-row sm:items-center sm:justify-between sm:p-6 lg:sticky lg:top-24 lg:order-last lg:flex-col lg:items-stretch lg:p-7">
      <div className="flex items-center gap-4">
        <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sand-100 text-clay-700 ring-1 ring-sand-200">
          <RoutineIcon className="h-6 w-6" />
        </span>
        <div className="min-w-0">
          <p data-routine-count className="font-serif text-2xl font-semibold text-ink lg:text-3xl">
            {routineCountLabel(items.length)}
          </p>
          <p className="mt-0.5 text-sm text-muted">Listed in the order you added them.</p>
        </div>
      </div>
      <ul role="list" className="flex flex-wrap gap-2 lg:border-t lg:border-sand-200 lg:pt-5">
        {breakdown.map(({ type, count }) => {
          const Icon = TYPE_ICON[type];
          return (
            <li
              key={type}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-sm font-semibold ${typeTheme(type).badge}`}
            >
              <Icon className="h-4 w-4" />
              {`${count} ${type}`}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

type PendingFocus = { kind: "item"; slug: string } | { kind: "empty" } | null;

/**
 * The Routine summary (US-08; Issue #17). A single Routine, in the order practices were added.
 * No reordering, timers, or scheduling (OQ-03).
 *
 * - Before saved state has loaded in this browser it shows a loading state, never an "empty" flash.
 * - With nothing in the Routine it shows the empty state with paths back to discovery.
 * - Routine slugs with no matching practice are skipped (and not counted) but never removed
 *   automatically; a failed content load shows the failure state and keeps every item.
 * - Removing an item updates the list and count at once, announces both, and moves focus to a
 *   nearby Remove button, or to the empty-state heading after the last one.
 */
export function RoutineView({ content }: { content: RoutineContent }) {
  const { hydrated, routine } = useSavedPractices();
  const [announcement, setAnnouncement] = useState("");
  // Where focus goes after the removed item leaves the list; applied after the next render.
  const pendingFocus = useRef<PendingFocus>(null);
  const removeButtons = useRef(new Map<string, HTMLButtonElement>());
  const emptyHeading = useRef<HTMLHeadingElement>(null);

  const items = content.ok ? resolveSavedPractices(routine.list, content.practices) : [];

  useEffect(() => {
    const target = pendingFocus.current;
    if (!target) return;
    pendingFocus.current = null;
    if (target.kind === "empty") emptyHeading.current?.focus();
    else removeButtons.current.get(target.slug)?.focus();
  });

  function remove(practice: Practice) {
    const index = items.findIndex((item) => item.slug === practice.slug);
    const neighbor = items[index + 1] ?? items[index - 1];
    if (!routine.remove(practice.slug)) return;
    pendingFocus.current = neighbor ? { kind: "item", slug: neighbor.slug } : { kind: "empty" };
    const remaining = items.length - 1;
    setAnnouncement(
      remaining > 0
        ? `Removed ${practice.title} from Routine. ${routineCountLabel(remaining)} in your Routine.`
        : `Removed ${practice.title} from Routine. Your Routine is empty.`,
    );
  }

  let body;
  if (!hydrated) {
    body = <LoadingState label="Loading your Routine" />;
  } else if (routine.list.length > 0 && !content.ok) {
    body = (
      <FailureState
        headingLevel={2}
        title="Your Routine could not be loaded"
        message="Something went wrong while loading your Routine. Please try again. The practices in your Routine are kept."
      />
    );
  } else if (items.length === 0) {
    body = (
      <EmptyState
        title="Your Routine is empty"
        message="Add practices from their details pages to collect them here, in the order you add them. Your Routine is kept in this browser only."
        action={DISCOVERY_LINKS}
        headingRef={emptyHeading}
        icon={<RoutineIcon className="h-7 w-7 text-clay-700" />}
      />
    );
  } else {
    body = (
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start xl:grid-cols-[minmax(0,1fr)_22rem] xl:gap-10">
        <RoutineSummary items={items} />
        <ol
          role="list"
          aria-label="Practices in your Routine"
          className="min-w-0 space-y-6 motion-safe:animate-enter"
        >
          {items.map((practice, index) => (
            <li
              key={practice.slug}
              className="grid min-w-0 grid-cols-[auto_minmax(0,1fr)] gap-x-4 sm:gap-x-6"
            >
              {/* Visual position only; the ordered list already conveys the order. */}
              <div aria-hidden="true" className="flex flex-col items-center">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-sage-700 font-serif text-lg font-semibold text-white shadow-card">
                  {index + 1}
                </span>
                {index < items.length - 1 ? (
                  <span className="-mb-6 mt-2 w-px flex-1 bg-sage-200" />
                ) : null}
              </div>
              <div className="flex min-w-0 flex-col gap-3">
                <PracticeCard
                  practice={practice}
                  href={practiceDetailsHref(practice)}
                  headingLevel={2}
                  layout="row"
                />
                <button
                  type="button"
                  ref={(element) => {
                    if (element) removeButtons.current.set(practice.slug, element);
                    else removeButtons.current.delete(practice.slug);
                  }}
                  onClick={() => remove(practice)}
                  className={`inline-flex min-h-10 items-center gap-2 self-start rounded-full border border-field bg-white px-4 py-2 text-sm font-semibold text-ink shadow-sm transition-colors duration-200 hover:border-clay-700 hover:bg-sand-100 hover:text-clay-700 ${focusRing}`}
                >
                  <TrashIcon className="h-4 w-4" />
                  Remove <span className="sr-only">{`${practice.title} from Routine`}</span>
                </button>
              </div>
            </li>
          ))}
        </ol>
      </div>
    );
  }

  return (
    <div data-routine-view>
      {/* Always mounted so removals and the new count are announced (RC-06). */}
      <p role="status" className="sr-only">
        {announcement}
      </p>
      {body}
    </div>
  );
}
