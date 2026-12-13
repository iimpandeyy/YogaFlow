"use client";

import { useState } from "react";
import { focusRing } from "@/components/layout/focus-ring";
import { useSavedPractices } from "@/lib/saved";

type FavoriteToggleProps = {
  /** Stable practice ID. Only this value is saved (POLICY §3). */
  slug: string;
  /**
   * Visual tone. "forest" is the deep-green style of the Yoga details page; the default is
   * unchanged. Behaviour, labels, and states are identical in both.
   */
  tone?: "default" | "forest";
};

/** Saved/unsaved looks for the "forest" tone (Yoga details). */
const FOREST_ON =
  "border-[#1f4a3a] bg-[#1f4a3a] text-white shadow-[0_8px_18px_-10px_rgb(13_31_25/0.7)] hover:border-[#143b2f] hover:bg-[#143b2f]";
const FOREST_OFF = "border-[#1f4a3a] bg-[#fdfbf6] text-[#143b2f] hover:bg-[#eef3e8]";

/** Heart icon; filled when saved. Decorative: the state is always also given in text. */
function HeartIcon({ filled }: { filled: boolean }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 24 24"
      className="h-5 w-5 shrink-0"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 20.5s-7.5-4.6-9.2-9.4C1.6 7.7 3.9 4.5 7.2 4.5c2 0 3.6 1.1 4.8 2.8 1.2-1.7 2.8-2.8 4.8-2.8 3.3 0 5.6 3.2 4.4 6.6-1.7 4.8-9.2 9.4-9.2 9.4z" />
    </svg>
  );
}

/**
 * Save / remove a practice from Favorites on its details page (US-07; Issue #16).
 *
 * - Saved state is shown by visible text and a filled/outlined icon, not color alone. The visible
 *   label is also the accessible name, so the label carries the state; `aria-pressed` is not used
 *   as well, because a toggle should not both change its label and report a pressed state.
 * - Until saved state has loaded in this browser (`hydrated`), the button is disabled and neutral,
 *   so it never shows a wrong saved/unsaved state.
 * - Each toggle updates immediately and writes a brief confirmation to a polite live region that
 *   stays mounted, so screen readers announce it.
 */
export function FavoriteToggle({ slug, tone = "default" }: FavoriteToggleProps) {
  const { hydrated, favorites } = useSavedPractices();
  const [confirmation, setConfirmation] = useState("");
  const saved = hydrated && favorites.has(slug);

  function toggle() {
    if (!hydrated) return;
    if (saved) {
      favorites.remove(slug);
      setConfirmation("Removed from Favorites");
    } else if (favorites.add(slug)) {
      setConfirmation("Added to Favorites");
    }
  }

  const base = `inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border-2 px-6 py-2.5 font-semibold shadow-sm transition-colors duration-150 sm:w-auto ${focusRing}`;
  const look = !hydrated
    ? "cursor-not-allowed border-sand-200 bg-sand-100 text-muted shadow-none"
    : tone === "forest"
      ? saved
        ? FOREST_ON
        : FOREST_OFF
      : saved
        ? "border-sage-700 bg-sage-700 text-white hover:border-sage-800 hover:bg-sage-800"
        : "border-sage-700 bg-white text-sage-800 hover:bg-sage-50";

  return (
    <div data-favorite-toggle className="flex min-w-0 flex-col gap-1">
      <button type="button" onClick={toggle} disabled={!hydrated} className={`${base} ${look}`}>
        {hydrated ? <HeartIcon filled={saved} /> : null}
        <span>{saved ? "Saved to Favorites" : "Save to Favorites"}</span>
      </button>
      <p role="status" className="min-h-5 px-1 text-sm font-medium text-sage-700">
        {confirmation}
      </p>
    </div>
  );
}
