import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { focusRing } from "@/components/layout/focus-ring";
import { ArrowRightIcon } from "@/components/layout/icons";
import { TYPE_ICON } from "@/components/practice/type-theme";
import type { Difficulty, Practice } from "@/lib/content";
import { practicePhotoAlt } from "@/lib/content/instructional-illustrations";

const DIFFICULTY_STEP: Record<Difficulty, number> = { Beginner: 1, Intermediate: 2, Advanced: 3 };

const pill =
  "inline-flex items-center gap-1.5 rounded-full border border-[#e6dfcf] bg-[#f7f2e7] px-3 py-1 text-[0.8125rem] font-medium leading-5 text-[#143b2f]";

/**
 * A practice in the Routine as the reference's horizontal card: the real image on the left (an
 * inset frame close to the photos' own 4:3 shape, so the whole pose shows, centered), and the real
 * type, difficulty, title, summary and body focus on the right, with an outlined arrow circle. The
 * title is the card's link, stretched over the card. Stacks on mobile.
 */
export function RoutineCard({ practice, href }: { practice: Practice; href: string }) {
  const TypeIcon = TYPE_ICON[practice.type];
  const step = practice.difficulty ? DIFFICULTY_STEP[practice.difficulty] : 0;
  return (
    <article className="group relative flex min-w-0 flex-col gap-4 rounded-[1.375rem] border border-[#ebe5d6] bg-[#fdfbf6] p-2 shadow-[0_1px_2px_rgb(20_59_47/0.04),0_16px_34px_-22px_rgb(20_59_47/0.4)] transition-[box-shadow,translate] duration-300 ease-out hover:shadow-[0_2px_4px_rgb(20_59_47/0.06),0_22px_40px_-20px_rgb(20_59_47/0.45)] has-[a:focus-visible]:outline-3 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-sage-800 sm:flex-row sm:items-stretch sm:gap-0 motion-safe:hover:-translate-y-0.5">
      <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden rounded-[1rem] bg-[#efe9dc] sm:aspect-auto sm:min-h-[12.25rem] sm:w-[40%] lg:w-[35%]">
        <Image
          src={practice.image.path}
          alt={practicePhotoAlt(practice)}
          fill
          sizes="(min-width: 1024px) 270px, (min-width: 640px) 40vw, 100vw"
          className="object-cover object-center"
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col px-3 pb-3 sm:py-2 sm:pr-3 sm:pl-6 lg:pl-7">
        <p className="flex flex-wrap gap-2">
          <span className={pill}>
            <TypeIcon className="h-4 w-4 text-[#275743]" />
            {practice.type}
          </span>
          {practice.difficulty ? (
            <span className={pill}>
              <span className="sr-only">Difficulty: </span>
              <svg
                aria-hidden="true"
                focusable="false"
                viewBox="0 0 14 12"
                className="h-3 w-3.5 shrink-0 text-[#275743]"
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
        <h2 className="mt-2.5 font-serif text-[1.6rem] leading-tight font-semibold tracking-tight text-balance break-words text-[#143b2f]">
          <Link
            href={href}
            className={`rounded after:absolute after:inset-0 after:content-[''] ${focusRing} supports-[selector(:has(*))]:focus-visible:outline-none`}
          >
            {practice.title}
          </Link>
        </h2>
        <p className="mt-2 line-clamp-3 max-w-[30rem] text-[0.9375rem] leading-relaxed break-words text-[#173229]/85 lg:text-base">
          {practice.summary}
        </p>
        <div className="mt-auto flex items-end justify-between gap-3 pt-3">
          {practice.bodyFocus.length > 0 ? (
            <p className="flex min-w-0 flex-wrap items-center gap-2 text-sm font-medium text-[#143b2f]">
              <span>Body Focus:</span>
              {practice.bodyFocus.map((value, index) => (
                <Fragment key={value}>
                  {index > 0 ? <span className="sr-only">, </span> : null}
                  <span className="rounded-full bg-[#f1eadb] px-3 py-1 text-sm">{value}</span>
                </Fragment>
              ))}
            </p>
          ) : (
            <span />
          )}
          <span
            aria-hidden="true"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#e3d8c1] bg-[#f8f1e2] text-[#143b2f] transition-colors duration-200 group-hover:border-[#275743] group-hover:bg-[#275743] group-hover:text-white"
          >
            <ArrowRightIcon className="h-[1.125rem] w-[1.125rem] motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </article>
  );
}
