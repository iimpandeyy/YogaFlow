"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type Ref } from "react";
import { focusRing } from "@/components/layout/focus-ring";
import {
  ArrowRightIcon,
  BreathworkIcon,
  HeartIcon,
  MeditationIcon,
  YogaIcon,
} from "@/components/layout/icons";
import { practiceDetailsHref } from "@/components/practice/practice-href";
import { FailureState } from "@/components/states/failure-state";
import { LoadingState } from "@/components/states/loading-state";
import type { Practice } from "@/lib/content";
import { resolveSavedPractices, useSavedPractices } from "@/lib/saved";
import { FavoriteCard } from "./favorite-card";
import { LeafBranch } from "./favorites-decor";
import { FavoritesHero, favoritesContainer } from "./favorites-hero";

/**
 * Practice content for resolving saved slugs. Only success or failure crosses the server → client
 * boundary; error details stay in the server log.
 */
export type FavoritesContent = { ok: true; practices: Practice[] } | { ok: false };

/** Discovery paths shown under the collection (US-07; SDD §6.3 Flow 2). The first is primary. */
const DISCOVERY_LINKS = [
  { href: "/yoga", label: "Browse Yoga", Icon: YogaIcon },
  { href: "/breathwork", label: "Browse Breathwork", Icon: BreathworkIcon },
  { href: "/meditation", label: "Browse Meditation", Icon: MeditationIcon },
] as const;

type PendingFocus = { kind: "item"; slug: string } | { kind: "empty" } | null;

/** Narrow centered column for the saved cards and the empty state (reference: ~850px). */
const collectionWidth = "mx-auto w-full max-w-[53.5rem]";

const primaryButton = `inline-flex min-h-11 items-center justify-center gap-2.5 rounded-[0.6rem] bg-[#143b2f] px-6 py-2.5 font-semibold text-white shadow-[0_8px_18px_-10px_rgb(13_31_25/0.7)] transition-colors duration-200 hover:bg-[#275743] ${focusRing}`;
const outlineButton = `inline-flex min-h-11 items-center justify-center gap-2.5 rounded-[0.6rem] border border-[#143b2f] bg-[#fcfaf5]/70 px-6 py-2.5 font-semibold text-[#143b2f] transition-colors duration-200 hover:bg-[#fcfaf5] ${focusRing}`;

function SavedPracticesHeading() {
  return (
    <div className="text-center">
      <div className="flex items-center justify-center gap-3 sm:gap-6">
        <span aria-hidden="true" className="h-px w-8 shrink-0 bg-[#c99a45]/70 sm:w-24" />
        <h2 className="font-serif text-[1.8rem] leading-tight font-semibold tracking-tight whitespace-nowrap text-[#143b2f] sm:text-[2.4rem]">
          Saved Practices
        </h2>
        <span aria-hidden="true" className="h-px w-8 shrink-0 bg-[#c99a45]/70 sm:w-24" />
      </div>
      <p className="mt-0.5 font-serif text-lg tracking-wide text-[#275743] italic">
        Your personal collection.
      </p>
    </div>
  );
}

/** "Discover more practices" panel: links to the three libraries (existing routes only). */
function DiscoverMore() {
  return (
    <section
      aria-labelledby="discover-more-heading"
      className="relative isolate overflow-hidden rounded-[1.5rem] bg-[linear-gradient(100deg,#e4e8d4_0%,#eeefe1_35%,#f1f0e4_65%,#e6e9d6_100%)] px-5 py-7 text-center shadow-[0_10px_28px_-22px_rgb(20_59_47/0.45)] sm:px-8 sm:py-6"
    >
      <LeafBranch className="absolute -top-8 -left-14 -z-10 hidden w-40 scale-x-[-1] rotate-[8deg] opacity-35 sm:block lg:-top-6 lg:-left-10 lg:w-60 lg:opacity-45" />
      <LeafBranch className="absolute -right-12 -bottom-14 -z-10 w-40 rotate-[-28deg] opacity-30 sm:w-48 lg:w-56 lg:opacity-40" />
      <h2
        id="discover-more-heading"
        className="font-serif text-[1.85rem] leading-tight font-semibold tracking-tight text-[#143b2f] sm:text-[2.15rem]"
      >
        Discover more practices
      </h2>
      <p className="mt-1 text-[#173229]/85 sm:text-[1.0625rem]">
        Explore Yoga, Breathwork and Meditation to build your collection.
      </p>
      <div className="mx-auto mt-4 flex max-w-xs flex-col gap-3 sm:max-w-none sm:flex-row sm:flex-wrap sm:justify-center sm:gap-3 lg:gap-6">
        {DISCOVERY_LINKS.map(({ href, label, Icon }, index) => (
          <Link
            key={href}
            href={href}
            className={`${index === 0 ? primaryButton : outlineButton} lg:min-w-[12.5rem]`}
          >
            <Icon className="h-5 w-5" />
            {label}
          </Link>
        ))}
      </div>
    </section>
  );
}

/** Designed empty state: never a blank page (RC-09). */
function EmptyFavorites({ headingRef }: { headingRef: Ref<HTMLHeadingElement> }) {
  return (
    <div
      data-state="empty"
      className={`${collectionWidth} rounded-[1.375rem] border border-[#ebe6d9] bg-[#fcfaf5] px-6 py-8 text-center shadow-[0_14px_32px_-20px_rgb(20_59_47/0.4)] sm:py-9`}
    >
      <div
        aria-hidden="true"
        className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#dde6ce]/80 text-[#275743]"
      >
        <HeartIcon className="h-8 w-8" />
      </div>
      <h3
        ref={headingRef}
        tabIndex={-1}
        className="mt-4 font-serif text-[1.75rem] font-semibold tracking-tight text-[#143b2f] outline-none sm:text-[2rem]"
      >
        No Favorites yet
      </h3>
      <p className="mx-auto mt-1.5 max-w-md leading-relaxed text-[#173229]/85">
        Save practices you enjoy and they&rsquo;ll appear here.
      </p>
      <p className="mx-auto mt-1 max-w-md text-sm text-[#173229]/70">
        Favorites are kept in this browser only.
      </p>
      <Link href="/yoga" className={`mt-5 ${primaryButton} rounded-full`}>
        Explore Practices
        <ArrowRightIcon className="h-4 w-4" />
      </Link>
    </div>
  );
}

/**
 * The Favorites page body (US-07; Issue #16): hero, saved collection, discovery panel, and
 * empty/loading/failure states. Behaviour is unchanged from #16:
 *
 * - Before saved state has loaded in this browser it shows a loading state, never an "empty" flash.
 * - With nothing saved it shows the empty state with paths back to discovery. That needs no content.
 * - Saved practices are listed in saved order. Saved slugs with no matching practice are skipped
 *   and are never removed automatically; a failed content load shows the failure state and keeps
 *   every saved item.
 * - Removing an item updates the list at once, announces it, and moves focus to a nearby control.
 */
export function FavoritesView({ content }: { content: FavoritesContent }) {
  const { hydrated, favorites } = useSavedPractices();
  const [announcement, setAnnouncement] = useState("");
  // Where focus goes after the removed item leaves the list; applied after the next render.
  const pendingFocus = useRef<PendingFocus>(null);
  const removeButtons = useRef(new Map<string, HTMLButtonElement>());
  const emptyHeading = useRef<HTMLHeadingElement>(null);

  const items = content.ok ? resolveSavedPractices(favorites.list, content.practices) : [];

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
    if (!favorites.remove(practice.slug)) return;
    pendingFocus.current = neighbor ? { kind: "item", slug: neighbor.slug } : { kind: "empty" };
    setAnnouncement(`Removed ${practice.title} from Favorites`);
  }

  const failed = hydrated && favorites.list.length > 0 && !content.ok;

  let body;
  if (!hydrated) {
    body = <LoadingState label="Loading your Favorites" />;
  } else if (failed) {
    body = (
      <FailureState
        headingLevel={2}
        title="Your Favorites could not be loaded"
        message="Something went wrong while loading your Favorites. Please try again. Your saved practices are kept."
      />
    );
  } else if (items.length === 0) {
    body = <EmptyFavorites headingRef={emptyHeading} />;
  } else {
    body = (
      <ul
        role="list"
        aria-label="Saved practices"
        className={`${collectionWidth} flex flex-col gap-5 motion-safe:animate-enter`}
      >
        {items.map((practice) => (
          <li key={practice.slug} className="min-w-0">
            <FavoriteCard
              practice={practice}
              href={practiceDetailsHref(practice)}
              onRemove={() => remove(practice)}
              removeRef={(element) => {
                if (element) removeButtons.current.set(practice.slug, element);
                else removeButtons.current.delete(practice.slug);
              }}
            />
          </li>
        ))}
      </ul>
    );
  }

  // The real count from saved state; unknown (no pill) until it can be resolved.
  const count = !hydrated || failed ? null : items.length;

  return (
    <div data-favorites-view className="bg-[#fbf8f1]">
      <FavoritesHero count={count} />
      <div className={`${favoritesContainer} pt-7 pb-8 sm:pt-8 sm:pb-10`}>
        {/* Always mounted so removals are announced (RC-06). */}
        <p role="status" className="sr-only">
          {announcement}
        </p>
        <SavedPracticesHeading />
        <div className="mt-5 sm:mt-6">{body}</div>
        <div className="mt-8">
          <DiscoverMore />
        </div>
      </div>
    </div>
  );
}
