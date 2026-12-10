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
import { LeafSprig } from "@/components/practice/yoga-decor";
import { FailureState } from "@/components/states/failure-state";
import { LoadingState } from "@/components/states/loading-state";
import type { Practice } from "@/lib/content";
import { resolveSavedPractices, useSavedPractices } from "@/lib/saved";
import { FavoriteCard } from "./favorite-card";
import { FavoritesHero, favoritesContainer } from "./favorites-hero";

/**
 * Practice content for resolving saved slugs. Only success or failure crosses the server → client
 * boundary; error details stay in the server log.
 */
export type FavoritesContent = { ok: true; practices: Practice[] } | { ok: false };

/** Discovery paths offered from an empty or small Favorites list (US-07; SDD §6.3 Flow 2). */
const DISCOVERY_LINKS = [
  { href: "/yoga", label: "Browse Yoga", Icon: YogaIcon },
  { href: "/breathwork", label: "Browse Breathwork", Icon: BreathworkIcon },
  { href: "/meditation", label: "Browse Meditation", Icon: MeditationIcon },
] as const;

/** Below this many saved practices, a short "Discover more practices" panel follows the list. */
const SMALL_COLLECTION = 3;

/**
 * Desktop layout for a small collection: the list takes as many of the three columns as it has
 * cards, and the discovery panel fills the rest, so one card never sits beside an empty page.
 * (Static class names, so Tailwind generates them.)
 */
const SMALL_LAYOUT = {
  1: { list: "lg:col-span-1 lg:grid-cols-1", panel: "lg:col-span-2" },
  2: { list: "lg:col-span-2 lg:grid-cols-2", panel: "lg:col-span-1" },
} as const;

type PendingFocus = { kind: "item"; slug: string } | { kind: "empty" } | null;

const browseLinkClass = `inline-flex min-h-11 items-center gap-2 rounded-full border border-[#d9d6ca] bg-white px-5 py-2.5 text-sm font-semibold text-[#143b2f] shadow-sm transition-colors duration-200 hover:border-[#275743] hover:bg-[#f3f6ef] ${focusRing}`;

function DiscoveryLinks() {
  return (
    <div className="flex flex-wrap gap-3">
      {DISCOVERY_LINKS.map(({ href, label, Icon }) => (
        <Link key={href} href={href} className={browseLinkClass}>
          <Icon className="h-4 w-4 text-[#275743]" />
          {label}
        </Link>
      ))}
    </div>
  );
}

/** Designed empty state: never a blank page (RC-09). */
function EmptyFavorites({ headingRef }: { headingRef: Ref<HTMLHeadingElement> }) {
  return (
    <div
      data-state="empty"
      className="relative isolate mx-auto max-w-2xl overflow-hidden rounded-[1.75rem] border border-[#e7e4da] bg-[linear-gradient(160deg,#fcfaf5_0%,#f8f1ea_60%,#eef2ea_100%)] px-6 py-10 text-center shadow-[0_12px_30px_-20px_rgb(20_59_47/0.35)] sm:px-10 sm:py-12"
    >
      <LeafSprig
        tone="light"
        className="absolute -bottom-6 -left-6 -z-10 w-28 rotate-[-10deg] opacity-50"
      />
      <LeafSprig
        tone="light"
        className="absolute -top-8 -right-6 -z-10 w-24 scale-x-[-1] rotate-[170deg] opacity-40"
      />
      <div
        aria-hidden="true"
        className="mx-auto inline-flex h-20 w-20 items-center justify-center rounded-full bg-[#fbf1ea] text-clay-700 ring-1 ring-gold-300/60"
      >
        <HeartIcon className="h-9 w-9" />
      </div>
      <h2
        ref={headingRef}
        tabIndex={-1}
        className="mt-5 font-serif text-3xl font-semibold tracking-tight text-[#143b2f] outline-none sm:text-4xl"
      >
        No Favorites yet
      </h2>
      <p className="mx-auto mt-2 max-w-md leading-relaxed text-[#173229]/85">
        Save practices you enjoy and they&rsquo;ll appear here.
      </p>
      <p className="mx-auto mt-1 max-w-md text-sm text-[#173229]/70">
        Favorites are kept in this browser only.
      </p>
      <Link
        href="/yoga"
        className={`mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#143b2f] px-6 py-2.5 font-semibold text-white shadow-[0_8px_20px_-10px_rgb(13_31_25/0.7)] transition-colors duration-200 hover:bg-[#275743] ${focusRing}`}
      >
        Explore Practices
        <ArrowRightIcon className="h-4 w-4" />
      </Link>
      <div className="mt-6 flex flex-col items-center gap-3">
        <p className="text-sm font-medium text-[#173229]/75">Or browse a library:</p>
        <DiscoveryLinks />
      </div>
    </div>
  );
}

/**
 * The Favorites page body (US-07; Issue #16): hero, saved collection, and empty/loading/failure
 * states. Behaviour is unchanged from #16:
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

  let body;
  if (!hydrated) {
    body = <LoadingState label="Loading your Favorites" />;
  } else if (favorites.list.length > 0 && !content.ok) {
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
    const layout = items.length < SMALL_COLLECTION ? SMALL_LAYOUT[items.length as 1 | 2] : null;
    body = (
      <>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 lg:px-2">
          <h2 className="font-serif text-4xl leading-tight font-semibold tracking-tight text-[#143b2f] sm:text-[2.6rem]">
            Saved Practices
          </h2>
          <span aria-hidden="true" className="hidden h-8 w-px bg-gold-400/70 sm:block" />
          <p className="font-serif text-lg text-[#173229]/80 italic">Your personal collection.</p>
        </div>
        <div className={`mt-7 ${layout ? "lg:grid lg:grid-cols-3 lg:gap-7" : ""}`}>
          <ul
            role="list"
            aria-label="Saved practices"
            className={`grid auto-rows-fr gap-6 sm:grid-cols-2 lg:gap-7 motion-safe:animate-enter ${layout ? layout.list : "lg:grid-cols-3"}`}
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
          {layout ? (
            <section
              aria-labelledby="discover-more-heading"
              className={`relative isolate mt-8 flex flex-col justify-center overflow-hidden rounded-[1.5rem] border border-[#e7e4da] bg-[linear-gradient(150deg,#fcfaf5_0%,#f8f1ea_50%,#e9f0e5_100%)] px-6 py-7 shadow-[0_12px_30px_-20px_rgb(20_59_47/0.35)] sm:px-8 lg:mt-0 lg:px-10 lg:py-10 ${layout.panel}`}
            >
              <LeafSprig
                tone="light"
                className="absolute -right-4 -bottom-8 -z-10 w-28 scale-x-[-1] rotate-[12deg] opacity-45"
              />
              <div>
                <h2
                  id="discover-more-heading"
                  className="font-serif text-2xl font-semibold tracking-tight text-[#143b2f] sm:text-[1.85rem]"
                >
                  Discover more practices
                </h2>
                <p className="mt-1 text-[#173229]/80">
                  Explore Yoga, Breathwork and Meditation to build your collection.
                </p>
              </div>
              <div className="mt-5">
                <DiscoveryLinks />
              </div>
            </section>
          ) : null}
        </div>
      </>
    );
  }

  const count = hydrated && content.ok ? items.length : null;

  return (
    <div data-favorites-view className="bg-[#fbf8f1]">
      <FavoritesHero count={count} />
      <div className={`${favoritesContainer} py-10 sm:py-12`}>
        {/* Always mounted so removals are announced (RC-06). */}
        <p role="status" className="sr-only">
          {announcement}
        </p>
        {body}
      </div>
    </div>
  );
}
