"use client";

import { useState } from "react";
import { focusRing } from "@/components/layout/focus-ring";
import { useSavedPractices } from "@/lib/saved";

type RoutineToggleProps = {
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

/**
 * Plus icon when the practice can be added; check mark once it is in the Routine.
 * Decorative: the state is always also given in text.
 */
function RoutineIcon({ added }: { added: boolean }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 24 24"
      className="h-5 w-5 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {added ? <path d="M4.5 12.5l5 5 10-11" /> : <path d="M12 5v14M5 12h14" />}
    </svg>
  );
}

/**
 * Add / remove a practice from the Routine on its details page (US-08; Issue #17).
 *
 * Mirrors the Favorites toggle (#16):
 * - The added state is shown by visible text and a plus/check icon, not color alone. The visible
 *   label is also the accessible name, so the label carries the state; `aria-pressed` is not used.
 * - When the practice is already in the Routine, the control shows "Added to Routine" and never
 *   offers a second add (D5). Activating it removes the practice from the Routine.
 * - Until saved state has loaded in this browser (`hydrated`), the button is disabled and neutral.
 * - Each change writes a brief confirmation to a polite live region that stays mounted.
 */
export function RoutineToggle({ slug, tone = "default" }: RoutineToggleProps) {
  const { hydrated, routine } = useSavedPractices();
  const [confirmation, setConfirmation] = useState("");
  const added = hydrated && routine.has(slug);

  function toggle() {
    if (!hydrated) return;
    if (added) {
      if (routine.remove(slug)) setConfirmation("Removed from Routine");
    } else if (routine.add(slug)) {
      setConfirmation("Added to Routine");
    }
  }

  const base = `inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border-2 px-6 py-2.5 font-semibold shadow-sm transition-colors duration-150 sm:w-auto ${focusRing}`;
  const look = !hydrated
    ? "cursor-not-allowed border-sand-200 bg-sand-100 text-muted shadow-none"
    : tone === "forest"
      ? added
        ? FOREST_ON
        : FOREST_OFF
      : added
        ? "border-sage-700 bg-sage-700 text-white hover:border-sage-800 hover:bg-sage-800"
        : "border-sage-700 bg-white text-sage-800 hover:bg-sage-50";

  return (
    <div data-routine-toggle className="flex min-w-0 flex-col gap-1">
      <button type="button" onClick={toggle} disabled={!hydrated} className={`${base} ${look}`}>
        {hydrated ? <RoutineIcon added={added} /> : null}
        <span>{added ? "Added to Routine" : "Add to Routine"}</span>
      </button>
      <p role="status" className="min-h-5 px-1 text-sm font-medium text-sage-700">
        {confirmation}
      </p>
    </div>
  );
}
