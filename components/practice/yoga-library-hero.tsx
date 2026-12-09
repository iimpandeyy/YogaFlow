import Image from "next/image";
import { YogaIcon } from "@/components/layout/icons";
import { pageContainer } from "@/components/layout/page-header";

/**
 * Compact Yoga Library hero (cream and forest, one existing pose image). The h1 names the page;
 * the image is decorative. `count` is the number of Yoga practices from the data-access layer,
 * or null when the list could not be loaded (then no number is shown).
 *
 * The bottom padding leaves room for the filter panel, which overlaps the hero's lower edge.
 */
export function YogaLibraryHero({ count }: { count: number | null }) {
  const countLabel = count === null ? null : `${count} ${count === 1 ? "Practice" : "Practices"}`;
  return (
    <section
      aria-labelledby="yoga-library-heading"
      className="relative isolate overflow-hidden border-b border-sand-200 bg-[linear-gradient(120deg,var(--color-sand-50)_0%,var(--color-sand-100)_55%,var(--color-sage-100)_100%)]"
    >
      {/* Organic forest shape behind the image column (decorative). */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 -z-10 hidden h-full w-[42%] rounded-bl-[6rem] bg-[linear-gradient(160deg,var(--color-forest-800)_0%,var(--color-forest-900)_100%)] md:block"
      />
      <div
        className={`${pageContainer} grid grid-cols-[minmax(0,1fr)] items-center gap-6 pt-8 pb-20 sm:pt-10 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] md:gap-10 md:pb-22 lg:pt-10`}
      >
        <div className="motion-safe:animate-enter">
          <p className="text-xs font-semibold tracking-[0.24em] text-sage-700 uppercase sm:text-sm">
            Yoga Library
          </p>
          <h1
            id="yoga-library-heading"
            className="mt-3 font-serif text-5xl leading-none font-semibold tracking-tight text-forest-900 sm:text-6xl"
          >
            Yoga
          </h1>
          <p className="mt-4 font-serif text-xl text-sage-700 italic sm:text-2xl">
            Move with strength, balance &amp; intention.
          </p>
          <p className="mt-3 max-w-lg leading-relaxed text-muted">
            {count === null
              ? "Explore guided practices for mobility, strength, balance and recovery."
              : `Explore ${count} guided practices for mobility, strength, balance and recovery.`}
          </p>
          {countLabel ? (
            <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-forest-900 px-4 py-2 text-sm font-semibold text-sand-50 shadow-card">
              <YogaIcon className="h-4 w-4 text-gold-300" />
              {countLabel}
            </p>
          ) : null}
        </div>
        <div className="relative mx-auto w-full max-w-[18rem] motion-safe:animate-enter sm:max-w-sm md:mx-0 md:ml-auto md:max-w-sm lg:max-w-[25rem]">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] rounded-tl-[4rem] md:rounded-tl-[5rem] shadow-lift ring-1 ring-black/5">
            <Image
              src="/images/practices/tree-pose.webp"
              alt=""
              width={1280}
              height={960}
              sizes="(min-width: 1024px) 400px, 384px"
              preload
              className="h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgb(13_31_25/0.35)_100%)]"
            />
          </div>
          <div
            aria-hidden="true"
            className="absolute -bottom-3 -left-3 -z-10 h-24 w-24 rounded-full bg-gold-300/40 blur-2xl"
          />
        </div>
      </div>
    </section>
  );
}
