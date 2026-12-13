import Image from "next/image";
import Link from "next/link";
import { Fragment, type Ref } from "react";
import { focusRing } from "@/components/layout/focus-ring";
import { ArrowRightIcon, HeartIcon } from "@/components/layout/icons";
import { TYPE_ICON } from "@/components/practice/type-theme";
import type { Difficulty, Practice } from "@/lib/content";
import { practicePhotoAlt } from "@/lib/content/instructional-illustrations";

type FavoriteCardProps = {
  practice: Practice;
  href: string;
  /** Calls the existing Favorites removal (owned by the Favorites view). */
  onRemove: () => void;
  /** Lets the Favorites view move focus to this card's remove control after a removal. */
  removeRef: Ref<HTMLButtonElement>;
};

const DIFFICULTY_STEP: Record<Difficulty, number> = { Beginner: 1, Intermediate: 2, Advanced: 3 };

const pill =
  "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[0.8125rem] font-medium leading-5 text-[#143b2f]";

/**
 * A saved practice as the reference's horizontal card: the real image on the left (inset, with a
 * cream filled-heart button that removes it from Favorites), and the real type, difficulty, title,
 * summary and body focus on the right with a forest arrow circle. The title is the card's link,
 * stretched over the card; the heart button sits above it as its own control. Stacks on mobile.
 */
export function FavoriteCard({ practice, href, onRemove, removeRef }: FavoriteCardProps) {
  const TypeIcon = TYPE_ICON[practice.type];
  const step = practice.difficulty ? DIFFICULTY_STEP[practice.difficulty] : 0;
  return (
    <article className="group relative flex min-w-0 flex-col gap-4 rounded-[1.375rem] border border-[#ebe6d9] bg-[#fcfaf5] p-2 shadow-[0_1px_2px_rgb(20_59_47/0.04),0_14px_32px_-20px_rgb(20_59_47/0.4)] transition-[box-shadow,translate] duration-300 ease-out hover:shadow-[0_2px_4px_rgb(20_59_47/0.06),0_22px_40px_-20px_rgb(20_59_47/0.45)] has-[a:focus-visible]:outline-3 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-sage-800 sm:flex-row sm:items-stretch sm:gap-0 motion-safe:hover:-translate-y-0.5">
      <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden rounded-[1rem] bg-[#efe9dc] sm:aspect-auto sm:min-h-[14rem] sm:w-[40%] lg:w-[36%]">
        <Image
          src={practice.image.path}
          alt={practicePhotoAlt(practice)}
          fill
          sizes="(min-width: 1024px) 310px, (min-width: 640px) 40vw, 100vw"
          className="object-cover object-center"
        />

        {/* Remove from Favorites: above the stretched title link, so it stays its own control. */}
        <div className="absolute top-3 right-3 z-10">
          <button
            type="button"
            ref={removeRef}
            onClick={onRemove}
            aria-label={`Remove ${practice.title} from Favorites`}
            className={`peer inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#fcfaf5] text-[#143b2f] shadow-[0_4px_12px_-4px_rgb(20_59_47/0.45)] transition-[background-color,transform] duration-200 hover:bg-white motion-safe:hover:scale-105 ${focusRing}`}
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
      </div>

      <div className="flex min-w-0 flex-1 flex-col px-3 pb-3 sm:py-2.5 sm:pr-3 sm:pl-7 lg:pr-5">
        <p className="flex flex-wrap gap-2">
          <span className={`${pill} bg-[#dde6ce]/80`}>
            <TypeIcon className="h-4 w-4 text-[#275743]" />
            {practice.type}
          </span>
          {practice.difficulty ? (
            <span className={`${pill} bg-[#f1e8d6]`}>
              <span className="sr-only">Difficulty: </span>
              <svg
                aria-hidden="true"
                focusable="false"
                viewBox="0 0 14 12"
                className="h-3 w-3.5 shrink-0 text-[#c99a45]"
              >
                {[0, 1, 2].map((index) => (
                  <rect
                    key={index}
                    x={index * 5}
                    y={8 - index * 4}
                    width="3.5"
                    height={4 + index * 4}
                    rx="1"
                    fill={index < step ? "currentColor" : "none"}
                    stroke="currentColor"
                    strokeWidth="1"
                  />
                ))}
              </svg>
              {practice.difficulty}
            </span>
          ) : null}
        </p>
        <h3 className="mt-2.5 font-serif text-[1.75rem] leading-tight font-semibold tracking-tight text-balance break-words text-[#143b2f] lg:text-[2rem]">
          <Link
            href={href}
            className={`rounded after:absolute after:inset-0 after:content-[''] ${focusRing} supports-[selector(:has(*))]:focus-visible:outline-none`}
          >
            {practice.title}
          </Link>
        </h3>
        <p className="mt-1.5 line-clamp-3 max-w-[30rem] text-[0.9375rem] leading-relaxed break-words text-[#173229]/85 lg:text-base">
          {practice.summary}
        </p>
        <div className="mt-auto flex items-end justify-between gap-3 pt-3">
          {practice.bodyFocus.length > 0 ? (
            <p className="flex min-w-0 flex-wrap items-center gap-2 text-[0.9375rem] font-medium text-[#143b2f]">
              <span>Body Focus:</span>
              {practice.bodyFocus.map((value, index) => (
                <Fragment key={value}>
                  {index > 0 ? <span className="sr-only">, </span> : null}
                  <span className="rounded-full bg-[#dde6ce]/80 px-3 py-0.5 text-sm">{value}</span>
                </Fragment>
              ))}
            </p>
          ) : (
            <span />
          )}
          <span
            aria-hidden="true"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#143b2f] text-white shadow-[0_6px_14px_-6px_rgb(13_31_25/0.6)] transition-colors duration-200 group-hover:bg-[#275743]"
          >
            <ArrowRightIcon className="h-5 w-5 motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </article>
  );
}
