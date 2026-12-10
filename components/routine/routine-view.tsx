"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type Ref } from "react";
import { LeafBranch } from "@/components/favorites/favorites-decor";
import { focusRing } from "@/components/layout/focus-ring";
import {
  BreathworkIcon,
  MeditationIcon,
  RoutineIcon,
  TrashIcon,
  YogaIcon,
} from "@/components/layout/icons";
import { TYPE_ICON } from "@/components/practice/type-theme";
import { practiceDetailsHref } from "@/components/practice/practice-href";
import { FailureState } from "@/components/states/failure-state";
import { LoadingState } from "@/components/states/loading-state";
import { PRACTICE_TYPES, type Practice } from "@/lib/content";
import { resolveSavedPractices, useSavedPractices } from "@/lib/saved";
import { RoutineCard } from "./routine-card";
import { RoutineHero, routineContainer } from "./routine-hero";

/**
 * Practice content for resolving Routine slugs. Only success or failure crosses the server →
 * client boundary; error details stay in the server log.
 */
export type RoutineContent = { ok: true; practices: Practice[] } | { ok: false };

/** Discovery paths offered from an empty Routine (US-08; SDD §6.3 refinement 3). */
const DISCOVERY_LINKS = [
  { href: "/yoga", label: "Browse Yoga", Icon: YogaIcon },
  { href: "/breathwork", label: "Browse Breathwork", Icon: BreathworkIcon },
  { href: "/meditation", label: "Browse Meditation", Icon: MeditationIcon },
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
 * Summary card beside the Routine list: the visible count (`data-routine-count`) and how many
 * practices of each type it holds. Each type is named in text; the icons are decorative.
 */
function RoutineSummary({ items }: { items: readonly Practice[] }) {
  const breakdown = routineBreakdown(items);
  return (
    <div className="relative isolate overflow-hidden rounded-[1.375rem] border border-[#ebe5d6] bg-[#fdfbf6] p-6 shadow-[0_1px_2px_rgb(20_59_47/0.04),0_16px_34px_-22px_rgb(20_59_47/0.4)] sm:px-7 lg:sticky lg:top-24">
      <LeafBranch className="absolute -right-20 -bottom-20 -z-10 w-44 rotate-[-58deg] opacity-30 saturate-[0.7]" />
      <div className="flex items-center gap-4">
        <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#efdfbf] bg-[#f8ecd6] text-[#9a6b2a]">
          <RoutineIcon className="h-6 w-6" />
        </span>
        <div className="min-w-0">
          <p
            data-routine-count
            className="font-serif text-[2rem] leading-tight font-semibold tracking-tight text-[#143b2f]"
          >
            {routineCountLabel(items.length)}
          </p>
          <p className="mt-0.5 text-sm text-[#173229]/80">Listed in the order you added them.</p>
        </div>
      </div>
      <ul role="list" className="mt-5 flex flex-wrap gap-2 border-t border-[#e9e2d2] pt-5">
        {breakdown.map(({ type, count }) => {
          const Icon = TYPE_ICON[type];
          return (
            <li
              key={type}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#c9d6bd] bg-[#eef3e6] px-3.5 py-1.5 text-[0.9375rem] font-semibold text-[#143b2f]"
            >
              <Icon className="h-4 w-4 text-[#275743]" />
              {`${count} ${type}`}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

const primaryButton = `inline-flex min-h-11 items-center justify-center gap-2.5 rounded-full bg-[#143b2f] px-6 py-2.5 font-semibold text-white shadow-[0_8px_18px_-10px_rgb(13_31_25/0.7)] transition-colors duration-200 hover:bg-[#275743] ${focusRing}`;
const outlineButton = `inline-flex min-h-11 items-center justify-center gap-2.5 rounded-full border border-[#143b2f] bg-[#fdfbf6] px-6 py-2.5 font-semibold text-[#143b2f] transition-colors duration-200 hover:bg-[#f3f6ef] ${focusRing}`;

/** Designed empty state: never a blank page (RC-09). */
function EmptyRoutine({ headingRef }: { headingRef: Ref<HTMLHeadingElement> }) {
  return (
    <div
      data-state="empty"
      className="relative isolate mx-auto max-w-3xl overflow-hidden rounded-[1.375rem] border border-[#ebe5d6] bg-[#fdfbf6] px-6 py-9 text-center shadow-[0_16px_34px_-22px_rgb(20_59_47/0.4)] sm:px-10 sm:py-10"
    >
      <LeafBranch className="absolute -right-24 -bottom-24 -z-10 w-52 rotate-[-58deg] opacity-25 saturate-[0.7]" />
      <div
        aria-hidden="true"
        className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-2xl border border-[#efdfbf] bg-[#f8ecd6] text-[#9a6b2a]"
      >
        <RoutineIcon className="h-7 w-7" />
      </div>
      <h2
        ref={headingRef}
        tabIndex={-1}
        className="mt-4 font-serif text-[1.85rem] font-semibold tracking-tight text-[#143b2f] outline-none sm:text-[2.1rem]"
      >
        Your Routine is empty
      </h2>
      <p className="mx-auto mt-1.5 max-w-md leading-relaxed text-[#173229]/85">
        Add practices from Yoga, Breathwork or Meditation to build your sequence.
      </p>
      <p className="mx-auto mt-1 max-w-md text-sm text-[#173229]/70">
        Your Routine is kept in this browser only.
      </p>
      <div className="mx-auto mt-6 flex max-w-xs flex-col gap-3 sm:max-w-none sm:flex-row sm:flex-wrap sm:justify-center">
        {DISCOVERY_LINKS.map(({ href, label, Icon }, index) => (
          <Link key={href} href={href} className={index === 0 ? primaryButton : outlineButton}>
            <Icon className="h-5 w-5" />
            {label}
          </Link>
        ))}
      </div>
    </div>
  );
}

type PendingFocus = { kind: "item"; slug: string } | { kind: "empty" } | null;

/**
 * The Routine page body (US-08; Issue #17): hero, the ordered sequence with a summary, and the
 * empty/loading/failure states. A single Routine, in the order practices were added. No
 * reordering, timers, or scheduling (OQ-03). Behaviour is unchanged from #17:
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

  const failed = hydrated && routine.list.length > 0 && !content.ok;

  let body;
  if (!hydrated) {
    body = <LoadingState label="Loading your Routine" />;
  } else if (failed) {
    body = (
      <FailureState
        headingLevel={2}
        title="Your Routine could not be loaded"
        message="Something went wrong while loading your Routine. Please try again. The practices in your Routine are kept."
      />
    );
  } else if (items.length === 0) {
    body = <EmptyRoutine headingRef={emptyHeading} />;
  } else {
    body = (
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_21rem] lg:items-start xl:grid-cols-[minmax(0,1fr)_22.75rem]">
        <ol
          role="list"
          aria-label="Practices in your Routine"
          className="min-w-0 space-y-7 motion-safe:animate-enter"
        >
          {items.map((practice, index) => (
            <li
              key={practice.slug}
              className="grid min-w-0 grid-cols-[auto_minmax(0,1fr)] gap-x-3 sm:gap-x-6"
            >
              {/* Visual position only; the ordered list already conveys the order. */}
              <div aria-hidden="true" className="flex flex-col items-center">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#1f4a3a] font-serif text-base font-semibold text-white shadow-[0_6px_14px_-6px_rgb(13_31_25/0.6)] sm:h-10 sm:w-10 sm:text-lg">
                  {index + 1}
                </span>
                {index < items.length - 1 ? (
                  <span className="mt-2 -mb-7 w-px flex-1 bg-[linear-gradient(180deg,#afc1aa,rgb(175_193_170/0.3))]" />
                ) : null}
              </div>
              <div className="flex min-w-0 flex-col gap-3.5">
                <RoutineCard practice={practice} href={practiceDetailsHref(practice)} />
                <button
                  type="button"
                  ref={(element) => {
                    if (element) removeButtons.current.set(practice.slug, element);
                    else removeButtons.current.delete(practice.slug);
                  }}
                  onClick={() => remove(practice)}
                  className={`inline-flex min-h-10 items-center gap-2 self-start rounded-full border border-[#cdb68b] bg-[#fdfbf6] px-4 py-2 text-[0.9375rem] font-semibold text-[#143b2f] shadow-[0_4px_10px_-8px_rgb(107_85_48/0.5)] transition-colors duration-200 hover:border-[#9a6b2a] hover:bg-[#f8ecd6] ${focusRing}`}
                >
                  <TrashIcon className="h-4 w-4" />
                  Remove <span className="sr-only">{`${practice.title} from Routine`}</span>
                </button>
              </div>
            </li>
          ))}
        </ol>
        <RoutineSummary items={items} />
      </div>
    );
  }

  // The real count from Routine state; unknown (no pill) until it can be resolved.
  const count = !hydrated || failed ? null : items.length;

  return (
    <div data-routine-view className="bg-[#fbf8f1]">
      <RoutineHero count={count} />
      <div className={`${routineContainer} pt-8 pb-12 sm:pt-10 sm:pb-14`}>
        {/* Always mounted so removals and the new count are announced (RC-06). */}
        <p role="status" className="sr-only">
          {announcement}
        </p>
        {body}
      </div>
    </div>
  );
}
