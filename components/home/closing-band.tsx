import Image from "next/image";
import { HERO_DESKTOP } from "@/components/home/home-hero";
import { Landscape } from "@/components/home/landscape";

/**
 * Final atmospheric Home band: the hero scene again, softened and deeply tinted, so the page
 * opens and closes in the same place. One plain-language line, no claims. The photo is
 * decorative; the forest overlay keeps the text at >= 12:1.
 */
export function ClosingBand() {
  return (
    <section
      aria-label="A closing thought"
      className="relative isolate overflow-hidden rounded-[2rem] bg-forest-900 px-6 pt-12 pb-20 text-center shadow-lift sm:px-10 sm:pt-14 sm:pb-24"
    >
      <Image
        src={HERO_DESKTOP.src}
        alt=""
        width={HERO_DESKTOP.width}
        height={HERO_DESKTOP.height}
        sizes="(min-width: 1280px) 1216px, 100vw"
        className="absolute inset-y-0 left-0 -z-10 h-full w-[230%] max-w-none object-cover object-left blur-[2px]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_115%,rgb(220_180_106/0.28)_0%,transparent_55%),linear-gradient(180deg,rgb(20_43_35/0.88)_0%,rgb(13_31_25/0.82)_60%,rgb(13_31_25/0.94)_100%)]"
      />
      <Landscape className="-z-10 h-16 opacity-90 sm:h-24" />
      <span
        aria-hidden="true"
        className="block font-serif text-5xl leading-none text-gold-400 sm:text-6xl"
      >
        &ldquo;
      </span>
      <p className="mx-auto mt-2 max-w-2xl font-serif text-2xl leading-snug text-sand-50 italic sm:text-3xl">
        A simple, consistent practice can support a calmer and more balanced day.
      </p>
      <div aria-hidden="true" className="mx-auto mt-6 h-0.5 w-14 rounded-full bg-gold-400/70" />
    </section>
  );
}
