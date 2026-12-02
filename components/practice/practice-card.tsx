import Link from "next/link";
import { focusRing } from "@/components/layout/focus-ring";
import type { Practice } from "@/lib/content";
import { PracticeImage } from "./practice-image";
import { BodyFocusList, DifficultyLabel, TypeLabel } from "./practice-labels";

type PracticeCardProps = {
  practice: Practice;
  /** Destination of the practice's details. The route scheme belongs to the details page (#13). */
  href: string;
  /** Level of the card title in the page outline. Defaults to 3. */
  headingLevel?: 2 | 3 | 4;
};

/**
 * Reusable practice card for every practice type (DD-04; US-01, US-05, US-06).
 *
 * The title is the link. A stretched overlay makes the whole card open the practice, while the
 * link's accessible name stays the practice title. Keyboard focus on the link draws the focus
 * ring around the whole card. Difficulty appears only when applicable and body focus only where
 * available. Reads the shared `Practice` type only; no per-type forks.
 */
export function PracticeCard({ practice, href, headingLevel = 3 }: PracticeCardProps) {
  const Heading = `h${headingLevel}` as const;
  return (
    <article className="group relative flex h-full min-w-0 flex-col rounded-2xl border border-sand-200 bg-white shadow-card transition-[box-shadow,border-color,translate] duration-200 ease-out hover:border-sage-200 hover:shadow-lift has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-sage-800 motion-safe:hover:-translate-y-1">
      <div className="overflow-hidden rounded-t-2xl">
        <PracticeImage
          practice={practice}
          sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, 100vw"
        />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <Heading className="font-serif text-xl leading-snug font-semibold break-words text-ink">
          <Link
            href={href}
            className={`rounded after:absolute after:inset-0 after:rounded-2xl after:content-[''] ${focusRing} supports-[selector(:has(*))]:focus-visible:outline-none`}
          >
            {practice.title}
          </Link>
        </Heading>
        <div className="flex flex-wrap gap-2">
          <TypeLabel type={practice.type} />
          {practice.difficulty ? <DifficultyLabel difficulty={practice.difficulty} /> : null}
        </div>
        <p className="line-clamp-3 text-sm leading-relaxed break-words text-muted">
          {practice.summary}
        </p>
        {practice.bodyFocus.length > 0 ? (
          <div className="mt-auto pt-1">
            <BodyFocusList values={practice.bodyFocus} />
          </div>
        ) : null}
      </div>
    </article>
  );
}
