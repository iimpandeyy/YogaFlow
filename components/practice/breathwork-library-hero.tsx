import Image from "next/image";
import { BreathworkIcon } from "@/components/layout/icons";
import { BreathRings, BreathWaves, MistyRange, breathContainer } from "./breathwork-decor";

/**
 * Breathwork Library hero: a soft misty scene (layered pale hills, faint gold contour, flowing
 * breath waves) with the seated Coherent Breathing figure blended into it on the right. The h1
 * names the page; all artwork is decorative. `count` comes from the data-access layer, or is null
 * when the list could not be loaded (then no number is shown).
 *
 * The bottom padding leaves room for the floating search panel, which overlaps the hero.
 */
export function BreathworkLibraryHero({ count }: { count: number | null }) {
  const countLabel = count === null ? null : `${count} ${count === 1 ? "Practice" : "Practices"}`;
  return (
    <section
      aria-labelledby="breathwork-library-heading"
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
          src="/images/practices/coherent-breathing.webp"
          alt=""
          fill
          sizes="(min-width: 1024px) 600px, 50vw"
          preload
          className="object-cover [mask-image:radial-gradient(ellipse_50%_54%_at_50%_44%,black_46%,transparent_100%)]"
        />
        <BreathRings className="absolute top-[24%] left-1/2 w-[44%] -translate-x-1/2 -translate-y-1/2 opacity-80" />
      </div>

      <div
        className={`${breathContainer} relative pt-9 pb-8 md:pt-9 md:pb-20 lg:pt-10 lg:pb-[4.5rem]`}
      >
        <div className="max-w-xl motion-safe:animate-enter md:max-w-[52%] lg:max-w-[36rem] lg:pl-14">
          <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.3em] text-forest-900 uppercase sm:text-sm">
            <span aria-hidden="true" className="h-px w-8 bg-gold-400/80 sm:w-10" />
            Breathwork Library
            <span aria-hidden="true" className="h-px w-8 bg-gold-400/80 sm:w-10" />
          </p>
          <h1
            id="breathwork-library-heading"
            className="mt-3 font-serif text-5xl leading-[0.95] font-semibold tracking-tight text-[#173229] sm:text-6xl md:text-[3.4rem] lg:text-[4.25rem]"
          >
            Breathwork
          </h1>
          <p className="mt-3 font-serif text-xl text-[#275743] italic sm:text-2xl lg:text-[1.65rem]">
            Breathe with calm, rhythm &amp; intention.
          </p>
          <p className="mt-2 max-w-[33rem] leading-relaxed text-[#173229]/85">
            Explore beginner-friendly breathing exercises for a calm, focused moment — anytime you
            need it.
          </p>
          {countLabel ? (
            <p className="mt-4 inline-flex items-center gap-2.5 rounded-full border border-[#afc1aa] bg-[#dde8dd]/85 px-5 py-2 text-base font-semibold text-[#143b2f] shadow-[0_4px_14px_-8px_rgb(20_59_47/0.4)] ring-1 ring-gold-300/40">
              <BreathworkIcon className="h-5 w-5" />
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
            src="/images/practices/coherent-breathing.webp"
            alt=""
            fill
            sizes="(min-width: 640px) 448px, 100vw"
            className="object-cover [mask-image:radial-gradient(ellipse_52%_52%_at_50%_48%,black_55%,transparent_100%)]"
          />
        </div>
      </div>
    </section>
  );
}
