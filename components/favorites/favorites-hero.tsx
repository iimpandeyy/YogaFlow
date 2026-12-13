import { HeartIcon } from "@/components/layout/icons";
import { breathContainer } from "@/components/practice/breathwork-decor";
import { HeartComposition, HeroBlend, LeafBranch } from "./favorites-decor";

/** Wide content width shared by the Favorites sections (same as the library pages). */
export const favoritesContainer = breathContainer;

/**
 * Compact Favorites hero: a soft cream background with a warm blush glow behind the text and a
 * sage glow behind a subtle heart, a leafy branch resting on the heart, a fine gold line, and an
 * organic edge that blends into the page (all decorative). `count` is the number of saved
 * practices, or null while it is not known (before saved state loads in this browser, or when
 * content failed to load for a non-empty list), so a wrong number is never shown.
 */
export function FavoritesHero({ count }: { count: number | null }) {
  return (
    <section
      aria-labelledby="favorites-heading"
      className="relative isolate overflow-hidden bg-[radial-gradient(ellipse_55%_85%_at_16%_38%,#f7ece1_0%,transparent_70%),radial-gradient(ellipse_42%_95%_at_80%_48%,#e8ecdd_0%,transparent_72%),linear-gradient(180deg,#f8f3e9_0%,#f5efe3_100%)]"
    >
      {/* One faint out-of-focus leaf shadow at the far left (decorative). */}
      <LeafBranch
        shadow
        className="absolute -top-14 -left-28 -z-10 w-72 scale-x-[-1] rotate-[-12deg] opacity-30"
      />
      <HeartComposition className="absolute inset-0 -z-10 hidden h-full w-full lg:block" />
      {/* Tablets have no room for the heart: the branch alone, kept clear of the text. */}
      <LeafBranch className="absolute -top-6 -right-10 -z-10 hidden w-52 opacity-90 md:block lg:hidden" />
      <HeroBlend className="absolute inset-x-0 bottom-0 -z-10 h-6 w-full sm:h-8" />

      <div className={`${favoritesContainer} pt-7 pb-10 sm:pt-8 sm:pb-11`}>
        <div className="motion-safe:animate-enter sm:pl-8 lg:pl-12 xl:pl-[8.5rem]">
          <div className="relative">
            {/* Gold accent: a small dot at the eyebrow, fading down beside the title. */}
            <span
              aria-hidden="true"
              className="absolute top-[0.4rem] -left-6 hidden h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#c99a45] sm:block lg:-left-8"
            />
            <span
              aria-hidden="true"
              className="absolute top-[1.15rem] bottom-1 -left-6 hidden w-px -translate-x-1/2 bg-[linear-gradient(180deg,#c99a45_0%,rgb(201_154_69/0.55)_60%,rgb(201_154_69/0)_100%)] sm:block lg:-left-8"
            />
            <p className="text-xs leading-5 font-semibold tracking-[0.32em] text-[#143b2f] uppercase sm:text-[0.8125rem]">
              Your Collection
            </p>
            <h1
              id="favorites-heading"
              className="mt-2.5 font-serif text-5xl leading-none font-semibold tracking-tight text-[#143b2f] sm:text-6xl lg:text-[3.6rem]"
            >
              Favorites
            </h1>
            <p className="mt-2.5 font-serif text-xl leading-snug tracking-wide text-[#275743] italic sm:text-[1.6rem]">
              Practices worth returning to.
            </p>
          </div>
          <p className="mt-3 max-w-[34rem] leading-relaxed text-[#173229]/85 sm:text-[1.0625rem]">
            Save the practices you enjoy and keep them easy to find.
          </p>
          {count !== null ? (
            <p className="mt-4 inline-flex items-center gap-2.5 rounded-full border border-[#c8d5b9] bg-[#dde6ce]/90 px-5 py-1.5 text-base font-semibold text-[#143b2f] shadow-[0_6px_16px_-10px_rgb(20_59_47/0.45)]">
              <HeartIcon filled className="h-[1.125rem] w-[1.125rem] text-[#275743]" />
              {count} Saved {count === 1 ? "Practice" : "Practices"}
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
