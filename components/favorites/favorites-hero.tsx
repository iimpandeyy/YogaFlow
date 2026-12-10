import { HeartIcon } from "@/components/layout/icons";
import { breathContainer } from "@/components/practice/breathwork-decor";
import { GlassHeart, LeafBranch } from "./favorites-decor";

/** Wide content width shared by the Favorites sections (same as the library pages). */
export const favoritesContainer = breathContainer;

/**
 * Compact Favorites hero (design-reference/favorites-library-reference.png): warm cream with a
 * pale glass heart and gold contour, a gold swoop, a leafy branch from the upper right and soft
 * blurred leaf shadows (all decorative). `count` is the number of saved practices, or null while
 * it is not known (before saved state loads in this browser, or when content failed to load for a
 * non-empty list), so a wrong number is never shown.
 */
export function FavoritesHero({ count }: { count: number | null }) {
  return (
    <section
      aria-labelledby="favorites-heading"
      className="relative isolate overflow-hidden bg-[linear-gradient(100deg,#f4ede0_0%,#f8f3e9_38%,#f7f2e7_62%,#eff0e3_100%)]"
    >
      {/* Out-of-focus leaf shadows (decorative). */}
      <LeafBranch
        shadow
        className="absolute -top-10 -left-24 -z-10 w-72 scale-x-[-1] rotate-[-10deg] opacity-45"
      />
      <LeafBranch
        shadow
        className="absolute -top-16 left-[52%] -z-10 hidden w-64 rotate-[25deg] opacity-30 lg:block"
      />
      <GlassHeart className="absolute inset-0 -z-10 hidden h-full w-full lg:block" />
      <LeafBranch className="absolute -top-2 -right-6 -z-10 hidden w-[15rem] md:block lg:-top-4 lg:-right-6 lg:w-[22rem]" />

      <div className={`${favoritesContainer} pt-6 pb-7 lg:pt-6 lg:pb-6`}>
        <div className="motion-safe:animate-enter sm:pl-6 lg:pl-12 xl:pl-[8.5rem]">
          <p className="text-xs font-semibold tracking-[0.32em] text-[#143b2f] uppercase sm:text-sm">
            Your Collection
          </p>
          <div className="relative mt-2 sm:mt-3">
            <span
              aria-hidden="true"
              className="absolute top-2 bottom-1 -left-6 hidden w-0.5 rounded-full bg-[#c99a45]/80 sm:block lg:-left-8"
            />
            <h1
              id="favorites-heading"
              className="font-serif text-5xl leading-[1.02] font-semibold tracking-tight text-[#143b2f] sm:text-6xl lg:text-[3.6rem]"
            >
              Favorites
            </h1>
            <p className="mt-1.5 font-serif text-xl tracking-wide text-[#275743] italic sm:text-[1.65rem]">
              Practices worth returning to.
            </p>
          </div>
          <p className="mt-2 max-w-[34rem] leading-relaxed tracking-[0.01em] text-[#173229]/90 sm:text-[1.0625rem]">
            Save the practices you enjoy and keep them easy to find.
          </p>
          {count !== null ? (
            <p className="mt-3.5 inline-flex items-center gap-2.5 rounded-full bg-[#dde6ce] px-5 py-1.5 text-base font-semibold text-[#143b2f]">
              <HeartIcon filled className="h-5 w-5 text-[#275743]" />
              {count} Saved {count === 1 ? "Practice" : "Practices"}
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
