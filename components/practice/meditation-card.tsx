import Image from "next/image";
import Link from "next/link";
import { focusRing } from "@/components/layout/focus-ring";
import { ArrowRightIcon, MeditationIcon } from "@/components/layout/icons";
import type { Practice } from "@/lib/content";
import { LevelGlyph } from "./breathwork-decor";

const tag =
  "inline-flex items-center gap-1.5 rounded-full border border-[#dde8dd] bg-[#f3f6ef] px-2.5 py-0.5 text-xs font-semibold leading-5 text-[#143b2f]";

/**
 * Compact horizontal Meditation card: the real image on the left, then the real title, the
 * Meditation tag, the real difficulty tag (only when the practice has one), and the real summary.
 *
 * The title is the only link; it is stretched over the whole card, so the card and the green
 * arrow circle (part of the same target, no extra tab stop) both open the practice.
 */
export function MeditationCard({ practice, href }: { practice: Practice; href: string }) {
  return (
    <article className="group relative flex h-full min-h-[8.75rem] min-w-0 overflow-hidden rounded-[1.125rem] border border-[#e7e4da] bg-[#fcfaf5] shadow-[0_1px_2px_rgb(20_59_47/0.04),0_10px_24px_-16px_rgb(20_59_47/0.3)] transition-[box-shadow,translate] duration-300 ease-out hover:shadow-[0_2px_4px_rgb(20_59_47/0.06),0_18px_34px_-16px_rgb(20_59_47/0.38)] has-[a:focus-visible]:outline-3 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-sage-800 motion-safe:hover:-translate-y-[3px]">
      <div className="relative w-[39%] shrink-0 overflow-hidden rounded-l-[1.125rem] p-1.5 pr-0">
        <div className="relative h-full min-h-[8rem] overflow-hidden rounded-[0.8rem]">
          <Image
            src={practice.image.path}
            alt={practice.image.alt}
            fill
            sizes="(min-width: 1280px) 170px, (min-width: 768px) 18vw, 40vw"
            className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out motion-safe:group-hover:scale-[1.02]"
          />
        </div>
      </div>
      <div className="flex min-w-0 flex-1 flex-col py-3 pr-3 pl-4 sm:pl-5">
        <h2 className="font-serif text-[1.2rem] leading-[1.2] font-semibold tracking-tight text-balance break-words text-[#143b2f] sm:text-[1.25rem]">
          <Link
            href={href}
            className={`rounded after:absolute after:inset-0 after:content-[''] ${focusRing} supports-[selector(:has(*))]:focus-visible:outline-none`}
          >
            {practice.title}
          </Link>
        </h2>
        <p className="mt-2 flex flex-wrap gap-1.5">
          <span className={tag}>
            <MeditationIcon className="h-3.5 w-3.5" />
            {practice.type}
          </span>
          {practice.difficulty ? (
            <span className={tag}>
              <LevelGlyph className="h-3.5 w-3.5" />
              <span className="sr-only">Difficulty: </span>
              {practice.difficulty}
            </span>
          ) : null}
        </p>
        <p className="mt-2 line-clamp-3 min-w-0 pr-10 text-[0.8125rem] leading-[1.45] break-words text-[#173229]/80">
          {practice.summary}
        </p>
        <span
          aria-hidden="true"
          className="absolute right-3 bottom-3 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#afc1aa] bg-white text-[#143b2f] shadow-sm transition-colors duration-200 group-hover:border-[#275743] group-hover:bg-[#275743] group-hover:text-white"
        >
          <ArrowRightIcon className="h-4 w-4 motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:translate-x-0.5" />
        </span>
      </div>
    </article>
  );
}
