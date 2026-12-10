import { LeafBranch } from "@/components/favorites/favorites-decor";
import { RoutineIcon } from "@/components/layout/icons";
import { RoutineMountains, RoutineSun, StackedStones } from "./routine-decor";

/** Content width shared by the Routine hero and list (reference: ~1230px at 1440). */
export const routineContainer = "mx-auto w-full max-w-[80.5rem] min-w-0 px-4 sm:px-6 lg:px-8";

/** "1 Practice in Routine", "3 Practices in Routine". */
export function routinePillLabel(count: number): string {
  return `${count} ${count === 1 ? "Practice" : "Practices"} in Routine`;
}

/**
 * Routine hero (design-reference/routine-library-reference.png): warm cream with pale sage
 * mountains, a soft sun, flowing gold lines, stacked stones with a leaf sprig and a branch at the
 * upper right (all decorative). `count` is the real number of practices in the Routine, or null
 * while it is not known, so a wrong number is never shown.
 */
export function RoutineHero({ count }: { count: number | null }) {
  return (
    <section
      aria-labelledby="routine-heading"
      className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#faf6ee_0%,#f6f1e6_100%)]"
    >
      <RoutineSun className="absolute top-[11%] right-[15.5%] -z-10 hidden h-52 w-52 lg:block" />
      <RoutineMountains className="absolute inset-x-0 bottom-0 -z-10 h-[86%] w-full" />
      <LeafBranch className="absolute -top-5 -right-4 -z-10 hidden w-56 opacity-70 saturate-[0.8] md:block lg:w-[17rem]" />
      <StackedStones className="absolute right-3 bottom-0 -z-10 hidden w-60 md:block lg:right-[8.5%] lg:w-[23.5rem]" />

      <div className={`${routineContainer} pt-8 pb-12 sm:pt-9 lg:pt-9 lg:pb-10`}>
        <div className="motion-safe:animate-enter">
          <p className="flex items-center gap-4 text-xs font-semibold tracking-[0.3em] text-[#6b5530] uppercase sm:text-sm">
            <span aria-hidden="true" className="hidden h-px w-14 bg-[#c99a45]/80 sm:block" />
            Your Practice Plan
            <span aria-hidden="true" className="h-px w-12 bg-[#c99a45]/80 sm:w-14" />
          </p>
          <div className="sm:pl-[4.5rem]">
            <h1
              id="routine-heading"
              className="mt-2.5 font-serif text-[3.25rem] leading-none font-semibold tracking-tight text-[#143b2f] sm:text-[4.1rem]"
            >
              Routine
            </h1>
            <p className="mt-2 font-serif text-[1.4rem] leading-snug text-[#275743] italic sm:text-[1.7rem]">
              Build a simple, consistent practice.
            </p>
            <p className="mt-2 max-w-[31rem] leading-relaxed text-[#173229] sm:text-[1.0625rem]">
              Create your personal sequence and practice in your own flow, at your own pace.
            </p>
            {count !== null ? (
              <p className="mt-4 inline-flex items-center gap-3 rounded-full border border-[#ecd9b4] bg-[#f8ecd6]/95 px-5 py-2.5 text-base font-semibold text-[#143b2f] shadow-[0_6px_16px_-10px_rgb(107_85_48/0.5)]">
                <RoutineIcon className="h-5 w-5 text-[#9a6b2a]" />
                {routinePillLabel(count)}
              </p>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
