import Image from "next/image";
import { MeditationIcon } from "@/components/layout/icons";
import {
  BreathRings,
  BreathWaves,
  BroadLeaves,
  MistyRange,
  breathContainer,
} from "./breathwork-decor";

/**
 * Meditation Library hero: a soft misty scene (layered pale hills, faint gold contour, flowing
 * breath waves) with the seated Breath Awareness Meditation figure blended into it on the right. The h1
 * names the page; all artwork is decorative. `count` comes from the data-access layer, or is null
 * when the list could not be loaded (then no number is shown).
 *
 * The bottom padding leaves room for the floating search panel, which overlaps the hero.
 */
export function MeditationLibraryHero({ count }: { count: number | null }) {
  const countLabel = count === null ? null : `${count} ${count === 1 ? "Practice" : "Practices"}`;
  return (
    <section
      aria-labelledby="meditation-library-heading"
      className="relative isolate overflow-hidden bg-[linear-gradient(90deg,#e9f1ed_0%,#dfece8_30%,#e8ede6_55%,#f1ebe1_78%,#f3ece3_100%)]"
    >
      {/* Atmosphere: misty hills along the base and breath waves drifting across (decorative). */}
      <MistyRange className="absolute inset-x-0 bottom-0 -z-10 h-[62%] w-full md:w-[70%]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-[22%] -z-10 h-72 w-[40rem] rounded-full bg-white/45 blur-3xl"
      />
      <BreathWaves className="absolute top-[24%] left-[28%] -z-10 hidden h-40 w-[62%] md:block" />

      {/* The figure, blended into the scene (md and up). */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-9%] bottom-0 -z-10 hidden aspect-[4/3] h-[73%] md:block lg:right-[2.5%] lg:-bottom-6 lg:h-[108%] min-[87.5rem]:right-[5%]"
      >
        <Image
          src="/images/practices/breath-awareness-meditation.webp"
          alt=""
          fill
          sizes="(min-width: 1024px) 600px, 50vw"
          preload
          className="object-cover contrast-[1.07] saturate-[1.04] [mask-image:radial-gradient(ellipse_51%_55%_at_50%_44%,black_60%,transparent_100%)]"
        />
        <BreathRings className="absolute top-[24%] left-1/2 w-[44%] -translate-x-1/2 -translate-y-1/2 [filter:drop-shadow(0_0_1.5px_rgb(110_165_155/0.6))]" />
      </div>

      {/* Translucent waves drifting across the figure, and a botanical spray at the top right
          (decorative; md and up, kept clear of the text). */}
      <BreathWaves className="absolute top-[30%] right-[3%] hidden h-32 w-[46%] opacity-100 [filter:drop-shadow(0_0_2px_rgb(110_165_155/0.75))] md:block lg:top-[33%]" />
      <BroadLeaves className="absolute -top-6 -right-8 hidden h-56 w-48 scale-x-[-1] rotate-[-8deg] opacity-60 lg:block" />

      <div
        className={`${breathContainer} relative pt-9 pb-8 md:pt-9 md:pb-20 lg:pt-10 lg:pb-[4.5rem]`}
      >
        <div className="max-w-xl motion-safe:animate-enter md:max-w-[52%] lg:max-w-[36rem] lg:pl-14">
          <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.3em] text-forest-900 uppercase sm:text-sm">
            <span aria-hidden="true" className="h-px w-8 bg-gold-400/80 sm:w-10" />
            Meditation Library
            <span aria-hidden="true" className="h-px w-8 bg-gold-400/80 sm:w-10" />
          </p>
          <h1
            id="meditation-library-heading"
            className="mt-3 font-serif text-5xl leading-[0.95] font-semibold tracking-tight text-[#173229] sm:text-6xl md:text-[3.4rem] lg:text-[4.25rem]"
          >
            Meditation
          </h1>
          <p className="mt-3 font-serif text-xl text-[#275743] italic sm:text-2xl lg:text-[1.65rem]">
            Build calm, clarity &amp; inner balance.
          </p>
          <p className="mt-2 max-w-[33rem] leading-relaxed text-[#173229]/85">
            Explore beginner-friendly meditation practices for a quiet, focused moment — anytime you
            need it.
          </p>
          {countLabel ? (
            <p className="mt-4 inline-flex items-center gap-2.5 rounded-full border border-gold-300/70 bg-[#f6efdc]/90 px-5 py-2 text-base font-semibold text-[#143b2f] shadow-[0_4px_14px_-8px_rgb(20_59_47/0.4)] ring-1 ring-gold-300/40">
              <MeditationIcon className="h-5 w-5" />
              {countLabel}
            </p>
          ) : null}
        </div>

        {/* Mobile: the figure sits under the text, softly faded at its edges. */}
        <div
          aria-hidden="true"
          className="relative mx-auto mt-6 aspect-[4/3] w-full max-w-md md:hidden"
        >
          <Image
            src="/images/practices/breath-awareness-meditation.webp"
            alt=""
            fill
            sizes="(min-width: 640px) 448px, 100vw"
            className="object-cover contrast-[1.07] saturate-[1.04] [mask-image:radial-gradient(ellipse_52%_52%_at_50%_48%,black_64%,transparent_100%)]"
          />
        </div>
      </div>
    </section>
  );
}
