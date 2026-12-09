import Image from "next/image";
import { YogaIcon } from "@/components/layout/icons";
import { LeafSprig, LotusLine, yogaContainer } from "./yoga-decor";

/**
 * Yoga Library hero: cream text side, layered forest organic shape on the right with the Tree
 * Pose image in a gold-edged oval frame. The h1 names the page; all imagery and shapes are
 * decorative. `count` is the number of Yoga practices from the data-access layer, or null when
 * the list could not be loaded (then no number is shown).
 *
 * The bottom padding leaves room for the floating filter panel, which overlaps the hero.
 */
export function YogaLibraryHero({ count }: { count: number | null }) {
  const countLabel = count === null ? null : `${count} ${count === 1 ? "Practice" : "Practices"}`;
  return (
    <section
      aria-labelledby="yoga-library-heading"
      className="relative isolate overflow-hidden bg-[linear-gradient(100deg,#f8f3e9_0%,var(--color-sand-100)_45%,#efe8da_100%)]"
    >
      {/* Edge foliage (decorative). */}
      {/* Only where the page has a wide enough left margin that it never touches the text. */}
      <LeafSprig className="absolute -top-8 -left-6 -z-10 hidden w-32 rotate-[-28deg] opacity-80 min-[1400px]:block" />
      <LeafSprig className="absolute -right-6 -bottom-4 -z-10 hidden w-28 scale-x-[-1] rotate-[24deg] opacity-45 lg:block" />

      {/* Layered organic forest form (decorative): sage under-layer, gold edge, forest body. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 -z-10 hidden w-[56%] md:block lg:w-[50%]"
      >
        <div className="absolute top-[-44%] left-[-9%] h-[188%] w-[146%] rounded-[50%] bg-sage-600/15 blur-2xl" />
        <div className="absolute top-[-40%] left-[-4%] h-[180%] w-[140%] rounded-[50%] bg-sage-600/12 blur-md" />
        <div className="absolute top-[-36%] left-[0%] h-[172%] w-[135%] rounded-[50%] border border-gold-400/60" />
        <div className="absolute top-[-36%] left-[2%] h-[172%] w-[135%] rounded-[50%] bg-[radial-gradient(ellipse_at_30%_50%,#1d4a39_0%,#123d2d_45%,#0e3326_100%)] shadow-[inset_18px_0_40px_rgb(143_167_141/0.18)]" />
      </div>

      <div
        className={`${yogaContainer} grid grid-cols-[minmax(0,1fr)] items-center gap-8 pt-9 pb-24 md:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] md:gap-6 md:pt-6 md:pb-16 lg:pt-5 lg:pb-14`}
      >
        <div className="relative motion-safe:animate-enter lg:pl-8">
          <p className="flex items-center gap-4 text-xs font-semibold tracking-[0.32em] text-forest-900 uppercase sm:text-sm">
            Yoga Library
            <span
              aria-hidden="true"
              className="h-px w-16 bg-gradient-to-r from-gold-400 to-transparent sm:w-20"
            />
          </p>
          <h1
            id="yoga-library-heading"
            className="mt-3 font-serif text-6xl leading-[0.92] font-semibold tracking-tight text-forest-900 sm:text-7xl lg:text-[5.25rem]"
          >
            Yoga
          </h1>
          <p className="mt-3 font-serif text-xl text-sage-700 italic sm:text-2xl lg:text-[1.6rem] xl:text-[1.75rem]">
            Move with strength, balance &amp; intention.
          </p>
          <p className="mt-2 max-w-xl leading-relaxed text-ink">
            {count === null
              ? "Explore guided practices for mobility, strength, balance and recovery."
              : `Explore ${count} guided practices for mobility, strength, balance and recovery.`}
          </p>
          {countLabel ? (
            <p className="mt-4 inline-flex items-center gap-2.5 rounded-full bg-forest-900 px-5 py-2.5 text-base font-semibold text-sand-50 shadow-[0_8px_20px_-10px_rgb(13_31_25/0.7)] ring-1 ring-gold-400/60">
              <YogaIcon className="h-5 w-5 text-gold-300" />
              {countLabel}
            </p>
          ) : null}
        </div>

        <div className="relative mx-auto w-full max-w-[22rem] motion-safe:animate-enter sm:max-w-md md:mx-0 md:ml-auto md:max-w-none md:pl-[16%] lg:pr-2">
          {/* Mobile: a forest backdrop behind the frame stands in for the organic form. */}
          <div
            aria-hidden="true"
            className="absolute inset-x-[-0.75rem] inset-y-[-0.75rem] -z-10 rounded-[2.5rem] bg-[radial-gradient(ellipse_at_40%_50%,#1d4a39_0%,#0e3326_100%)] ring-2 ring-gold-400/50 md:hidden"
          />
          <LotusLine className="absolute top-1/2 left-0 hidden h-36 w-16 -translate-y-1/2 text-gold-400 md:block lg:left-[3%] lg:h-44 lg:w-20" />
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2rem] border-2 border-gold-400/90 shadow-[0_18px_40px_-18px_rgb(0_0_0/0.55)] md:ml-auto md:max-w-[27.75rem] md:rounded-[46%/50%] xl:max-w-[29rem]">
            <Image
              src="/images/practices/tree-pose.webp"
              alt=""
              width={1280}
              height={960}
              sizes="(min-width: 1024px) 500px, (min-width: 768px) 40vw, 448px"
              preload
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
