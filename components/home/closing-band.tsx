import { Landscape, SunriseGlow } from "@/components/home/landscape";

/** Final atmospheric Home band (decorative landscape, one plain-language line, no claims). */
export function ClosingBand() {
  return (
    <section
      aria-label="A closing thought"
      className="relative isolate overflow-hidden rounded-[2rem] bg-forest-900 bg-[linear-gradient(180deg,#2b4a3b_0%,#142b23_55%,#0d1f19_100%)] px-6 pt-14 pb-24 text-center shadow-lift sm:px-10 sm:pt-16 sm:pb-28"
    >
      <SunriseGlow className="top-[38%] left-1/2 h-56 w-[36rem] max-w-[120%] -translate-x-1/2" />
      <Landscape className="h-20 sm:h-28" />
      <span
        aria-hidden="true"
        className="block font-serif text-5xl leading-none text-gold-400 sm:text-6xl"
      >
        &ldquo;
      </span>
      <p className="relative mx-auto mt-2 max-w-2xl font-serif text-2xl leading-snug text-sand-50 italic sm:text-3xl">
        A simple, consistent practice can support a calmer and more balanced day.
      </p>
      <div
        aria-hidden="true"
        className="relative mx-auto mt-6 h-0.5 w-14 rounded-full bg-gold-400/70"
      />
    </section>
  );
}
