import Link from "next/link";
import { focusRing } from "@/components/layout/focus-ring";
import { ArrowRightIcon } from "@/components/layout/icons";
import type { Practice } from "@/lib/content";
import { PracticeImage } from "./practice-image";
import { BodyFocusList, DifficultyLabel, TypeLabel } from "./practice-labels";

type PracticeCardProps = {
  practice: Practice;
  /** Destination of the practice's details. The route scheme belongs to the details page (#13). */
  href: string;
  /** Level of the card title in the page outline. Defaults to 3. */
  headingLevel?: 2 | 3 | 4;
  /**
   * "stacked" (default): image above the text, for grids. "row": image beside the text from the
   * `sm` breakpoint, for ordered lists such as the Routine.
   */
  layout?: "stacked" | "row";
};

/**
 * Reusable practice card for every practice type (DD-04; US-01, US-05, US-06).
 *
 * The title is the link. A stretched overlay makes the whole card open the practice, while the
 * link's accessible name stays the practice title. Keyboard focus on the link draws the focus
 * ring around the whole card. Difficulty appears only when applicable and body focus only where
 * available. Reads the shared `Practice` type only; no per-type forks.
 */
export function PracticeCard({
  practice,
  href,
  headingLevel = 3,
  layout = "stacked",
}: PracticeCardProps) {
  const Heading = `h${headingLevel}` as const;
  const row = layout === "row";
  return (
    <article
      className={`group relative flex h-full min-w-0 flex-col rounded-[1.25rem] ${row ? "sm:flex-row" : ""} border border-sand-200 bg-white shadow-card transition-[box-shadow,border-color,translate] duration-300 ease-out hover:border-sage-200 hover:shadow-lift has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-sage-800 motion-safe:hover:-translate-y-1`}
    >
      <div
        className={`overflow-hidden rounded-t-[1.25rem] ${
          row
            ? "sm:w-56 sm:shrink-0 sm:self-stretch sm:rounded-tr-none sm:rounded-l-[1.25rem] lg:w-64 sm:[&>div]:h-full"
            : ""
        }`}
      >
        <PracticeImage
          practice={practice}
          sizes="(min-width: 1280px) 400px, (min-width: 1024px) 31vw, (min-width: 640px) 46vw, 100vw"
        />
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <Heading className="font-serif text-[1.375rem] leading-snug font-semibold tracking-tight break-words text-ink">
          <Link
            href={href}
            className={`rounded transition-colors duration-200 group-hover:text-sage-800 after:absolute after:inset-0 after:rounded-[1.25rem] after:content-[''] ${focusRing} supports-[selector(:has(*))]:focus-visible:outline-none`}
          >
            {practice.title}
          </Link>
        </Heading>
        {/* Shown above the title, but after it in reading order. */}
        <div className="order-first mb-3 flex flex-wrap gap-2">
          <TypeLabel type={practice.type} />
          {practice.difficulty ? <DifficultyLabel difficulty={practice.difficulty} /> : null}
        </div>
        <p className="mt-2 line-clamp-3 text-[0.9375rem] leading-relaxed break-words text-muted">
          {practice.summary}
        </p>
        <div className="mt-auto flex items-end justify-between gap-3 pt-5">
          <div className="min-w-0">
            {practice.bodyFocus.length > 0 ? <BodyFocusList values={practice.bodyFocus} /> : null}
          </div>
          {/* Decorative cue that the whole card opens the practice; the title link names it. */}
          <span
            aria-hidden="true"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sand-100 text-sage-800 ring-1 ring-sand-200 transition-colors duration-200 group-hover:bg-sage-700 group-hover:text-white group-hover:ring-sage-700"
          >
            <ArrowRightIcon className="h-4 w-4 motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </article>
  );
}
