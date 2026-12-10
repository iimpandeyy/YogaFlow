import Link from "next/link";
import type { Ref } from "react";
import { focusRing } from "@/components/layout/focus-ring";
import { ArrowRightIcon, HeartIcon } from "@/components/layout/icons";
import { PracticeImage } from "@/components/practice/practice-image";
import { BodyFocusList, DifficultyLabel, TypeLabel } from "@/components/practice/practice-labels";
import type { Practice } from "@/lib/content";

type FavoriteCardProps = {
  practice: Practice;
  href: string;
  /** Calls the existing Favorites removal (owned by the Favorites view). */
  onRemove: () => void;
  /** Lets the Favorites view move focus to this card's remove control after a removal. */
  removeRef: Ref<HTMLButtonElement>;
};

/**
 * A saved practice in the Favorites collection: the real image, type and difficulty, title,
 * summary, and body focus. The title is the card's link, stretched over the card; the filled
 * heart in the image corner is a separate button above it that removes the practice from
 * Favorites (accessible name "Remove <title> from Favorites").
 */
export function FavoriteCard({ practice, href, onRemove, removeRef }: FavoriteCardProps) {
  return (
    <article className="group relative flex h-full min-w-0 flex-col overflow-hidden rounded-[1.5rem] border border-[#e7e4da] bg-[#fcfaf5] shadow-[0_1px_2px_rgb(20_59_47/0.04),0_12px_28px_-18px_rgb(20_59_47/0.35)] transition-[box-shadow,translate] duration-300 ease-out hover:shadow-[0_2px_4px_rgb(20_59_47/0.06),0_20px_38px_-18px_rgb(20_59_47/0.42)] has-[a:focus-visible]:outline-3 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-sage-800 motion-safe:hover:-translate-y-[3px]">
      <div className="relative">
        <PracticeImage
          practice={practice}
          sizes="(min-width: 1024px) 400px, (min-width: 640px) 46vw, 100vw"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-black/10 to-transparent"
        />
      </div>

      {/* Remove from Favorites: above the stretched title link, so it stays its own control. */}
      <div className="absolute top-3 right-3 z-10">
        <button
          type="button"
          ref={removeRef}
          onClick={onRemove}
          aria-label={`Remove ${practice.title} from Favorites`}
          className={`peer inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-clay-700 shadow-[0_4px_12px_-4px_rgb(0_0_0/0.3)] ring-1 ring-black/5 backdrop-blur-sm transition-[background-color,transform,color] duration-200 hover:bg-white hover:text-[#8f4a33] motion-safe:hover:scale-105 ${focusRing}`}
        >
          <HeartIcon filled className="h-5 w-5" />
        </button>
        {/* Visual hint on hover/focus; the button's own name is what assistive tech reads. */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 right-full mr-2 -translate-y-1/2 rounded-full bg-[#143b2f] px-3 py-1 text-xs font-semibold whitespace-nowrap text-white opacity-0 shadow-sm transition-opacity duration-150 peer-hover:opacity-100 peer-focus-visible:opacity-100"
        >
          Remove from Favorites
        </span>
      </div>

      <div className="flex flex-1 flex-col px-5 pt-4 pb-5 sm:px-6">
        <p className="flex flex-wrap gap-1.5">
          <TypeLabel type={practice.type} />
          {practice.difficulty ? <DifficultyLabel difficulty={practice.difficulty} /> : null}
        </p>
        <h3 className="mt-3 font-serif text-[1.45rem] leading-snug font-semibold tracking-tight text-balance break-words text-[#143b2f]">
          <Link
            href={href}
            className={`rounded after:absolute after:inset-0 after:content-[''] ${focusRing} supports-[selector(:has(*))]:focus-visible:outline-none`}
          >
            {practice.title}
          </Link>
        </h3>
        <p className="mt-1.5 line-clamp-3 text-[0.9375rem] leading-relaxed break-words text-[#173229]/80">
          {practice.summary}
        </p>
        <div className="mt-auto flex items-end justify-between gap-3 pt-4">
          <div className="min-w-0">
            {practice.bodyFocus.length > 0 ? <BodyFocusList values={practice.bodyFocus} /> : null}
          </div>
          <span
            aria-hidden="true"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#275743] text-white transition-colors duration-200 group-hover:bg-[#143b2f]"
          >
            <ArrowRightIcon className="h-4 w-4 motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </article>
  );
}
