import Image from "next/image";
import Link from "next/link";
import { focusRing } from "@/components/layout/focus-ring";
import { ArrowRightIcon } from "@/components/layout/icons";
import type { Practice } from "@/lib/content";
import { practicePhotoAlt } from "@/lib/content/instructional-illustrations";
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
  /**
   * "default": the shared card. "feature": the Yoga Library card (larger image with a soft
   * bottom gradient and gentle zoom on hover, difficulty badge on the image, prominent title).
   * Same content and the same single title link either way.
   */
  variant?: "default" | "feature";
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
  variant = "default",
}: PracticeCardProps) {
  const Heading = `h${headingLevel}` as const;
  if (variant === "feature") {
    return <FeatureCard practice={practice} href={href} Heading={Heading} />;
  }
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

const IMAGE_SIZES =
  "(min-width: 1280px) 440px, (min-width: 1024px) 31vw, (min-width: 640px) 46vw, 100vw";

/** Small line icons for the feature card's metadata row (decorative; the text carries meaning). */
function LevelGlyph() {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 16 16" className="h-4 w-4 shrink-0">
      {/* Rising bars: a level, not a time. */}
      <rect x="2" y="9.5" width="3" height="4.5" rx="0.8" fill="currentColor" />
      <rect
        x="6.5"
        y="6"
        width="3"
        height="8"
        rx="0.8"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <rect
        x="11"
        y="2.5"
        width="3"
        height="11.5"
        rx="0.8"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      />
    </svg>
  );
}
function FocusGlyph() {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 16 16" className="h-4 w-4 shrink-0">
      <circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="8" cy="8" r="3.3" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="8" cy="8" r="0.9" fill="currentColor" />
    </svg>
  );
}

/**
 * Yoga Library card: the image fills the card, and the title and real metadata (difficulty,
 * body focus) sit on a deep forest gradient over its lower part. The title link is stretched over
 * the whole card; the gold arrow circle is part of that same link target (no extra tab stop).
 */
function FeatureCard({
  practice,
  href,
  Heading,
}: {
  practice: Practice;
  href: string;
  Heading: "h2" | "h3" | "h4";
}) {
  return (
    <article className="group relative isolate aspect-[4/3] min-w-0 overflow-hidden rounded-[1.5rem] bg-forest-900 shadow-[0_2px_4px_rgb(13_31_25/0.06),0_16px_32px_-16px_rgb(13_31_25/0.45)] ring-1 ring-black/5 transition-[box-shadow,translate] duration-300 ease-out hover:shadow-[0_4px_8px_rgb(13_31_25/0.08),0_26px_44px_-18px_rgb(13_31_25/0.55)] has-[a:focus-visible]:outline-3 has-[a:focus-visible]:outline-offset-3 has-[a:focus-visible]:outline-sage-800 sm:aspect-[3/2] motion-safe:hover:-translate-y-1">
      <Image
        src={practice.image.path}
        alt={practicePhotoAlt(practice)}
        fill
        sizes={IMAGE_SIZES}
        className="-z-10 object-cover object-[50%_40%] motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out motion-safe:group-hover:scale-[1.03]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(14_51_38/0.96)_0%,rgb(18_61_45/0.86)_18%,rgb(18_61_45/0.45)_33%,transparent_50%)]"
      />
      {practice.difficulty ? (
        <div className="absolute top-3.5 left-3.5 rounded-full shadow-[0_2px_8px_rgb(0_0_0/0.15)]">
          <DifficultyLabel difficulty={practice.difficulty} />
        </div>
      ) : null}
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 px-5 pb-4 sm:px-6 sm:pb-5">
        <div className="min-w-0">
          <Heading className="font-serif text-[1.6rem] leading-tight font-semibold tracking-tight break-words text-[#fbf7ef] [text-shadow:0_1px_8px_rgb(0_0_0/0.35)]">
            <Link
              href={href}
              className={`rounded after:absolute after:inset-0 after:content-[''] ${focusRing} supports-[selector(:has(*))]:focus-visible:outline-none`}
            >
              {practice.title}
            </Link>
          </Heading>
          <p className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm font-medium text-[#f4efe4]">
            {practice.difficulty ? (
              <>
                <span aria-hidden="true" className="inline-flex items-center gap-1.5">
                  <span className="text-gold-300">
                    <LevelGlyph />
                  </span>
                  {practice.difficulty}
                </span>
                {practice.bodyFocus.length > 0 ? (
                  <span aria-hidden="true" className="h-3.5 w-px bg-[#f4efe4]/50" />
                ) : null}
              </>
            ) : null}
            {practice.bodyFocus.length > 0 ? (
              <span className="inline-flex min-w-0 items-center gap-1.5">
                <span className="text-gold-300">
                  <FocusGlyph />
                </span>
                <span className="sr-only">Body focus: </span>
                <span className="min-w-0 break-words">{practice.bodyFocus.join(", ")}</span>
              </span>
            ) : null}
          </p>
        </div>
        <span
          aria-hidden="true"
          className="mb-0.5 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-gold-300 bg-forest-900/30 text-gold-300 transition-[background-color,box-shadow] duration-200 group-hover:bg-forest-900/60 group-hover:shadow-[0_0_16px_rgb(236_210_155/0.45)]"
        >
          <ArrowRightIcon className="h-5 w-5 motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:translate-x-0.5" />
        </span>
      </div>
    </article>
  );
}
