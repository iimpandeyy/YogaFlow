import { HeartIcon } from "@/components/layout/icons";
import { breathContainer } from "@/components/practice/breathwork-decor";
import { LeafSprig } from "@/components/practice/yoga-decor";

/** Wide content width shared by the Favorites sections (same as the library pages). */
export const favoritesContainer = breathContainer;

/**
 * Compact Favorites hero: warm cream with a soft blush/sage wash, a large translucent heart
 * outline and pale leaves on the right (all decorative), and a thin gold accent. `count` is the
 * number of saved practices shown below, or null before saved state has loaded in this browser
 * (then no number is shown, so there is never a wrong count).
 */
export function FavoritesHero({ count }: { count: number | null }) {
  return (
    <section
      aria-labelledby="favorites-heading"
      className="relative isolate overflow-hidden bg-[linear-gradient(100deg,#f8f3e9_0%,#f6ece4_45%,#f1e6df_62%,#e7eee6_100%)]"
    >
      {/* Large translucent heart outline and leaves on the right (decorative). */}
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 200 180"
        fill="none"
        className="pointer-events-none absolute top-1/2 right-[3%] -z-10 hidden h-[88%] -translate-y-1/2 md:block lg:right-[11%]"
      >
        <path
          d="M100 168s-78-46-92-96C-1 40 20 10 52 10c21 0 37 12 48 30 11-18 27-30 48-30 32 0 53 30 44 62-14 50-92 96-92 96z"
          fill="#e9cfc4"
          fillOpacity="0.28"
          stroke="#c99a45"
          strokeOpacity="0.4"
          strokeWidth="1.2"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M100 150s-62-37-73-77C20 47 37 25 62 25c16 0 29 9 38 24 9-15 22-24 38-24 25 0 42 22 35 48-11 40-73 77-73 77z"
          stroke="#8fa78d"
          strokeOpacity="0.4"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <LeafSprig
        tone="light"
        className="absolute -right-6 -bottom-6 -z-10 hidden w-32 scale-x-[-1] rotate-[18deg] opacity-55 md:block"
      />
      <LeafSprig
        tone="light"
        className="absolute -top-8 right-[30%] -z-10 hidden w-20 rotate-[160deg] opacity-35 lg:block"
      />

      <div className={`${favoritesContainer} py-9 sm:py-10 lg:py-10`}>
        <div className="max-w-xl motion-safe:animate-enter lg:pl-14">
          <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.3em] text-forest-900 uppercase sm:text-sm">
            Your Collection
            <span aria-hidden="true" className="h-px w-12 bg-gold-400/80 sm:w-16" />
          </p>
          <h1
            id="favorites-heading"
            className="mt-3 font-serif text-5xl leading-[0.95] font-semibold tracking-tight text-[#173229] sm:text-6xl lg:text-[4.25rem]"
          >
            Favorites
          </h1>
          <p className="mt-3 font-serif text-xl text-[#275743] italic sm:text-2xl">
            Practices worth returning to.
          </p>
          <p className="mt-2 leading-relaxed text-[#173229]/85">
            Save the practices you enjoy and keep them easy to find.
          </p>
          {count !== null && count > 0 ? (
            <p className="mt-4 inline-flex items-center gap-2.5 rounded-full border border-gold-300/70 bg-[#fbf1ea] px-5 py-2 text-base font-semibold text-[#143b2f] shadow-[0_4px_14px_-8px_rgb(20_59_47/0.4)]">
              <HeartIcon filled className="h-5 w-5 text-clay-700" />
              {count} Saved {count === 1 ? "Practice" : "Practices"}
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
