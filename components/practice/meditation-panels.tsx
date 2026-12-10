import {
  BreathWaves,
  BroadLeaves,
  FocusRingGlyph,
  LotusGlyph,
  MistyRange,
  ResetGlyph,
} from "./breathwork-decor";

const POINTS = [
  { title: "Calm", text: "Settle into a quieter mind.", Icon: LotusGlyph },
  { title: "Focus", text: "Bring attention to the present.", Icon: FocusRingGlyph },
  { title: "Balance", text: "Create space to pause and reset.", Icon: ResetGlyph },
] as const;

/**
 * The two closing panels of the Meditation Library: "Why practice meditation?" (three neutral,
 * general-wellness points; owner-provided wording 2026-12-10) and a short quote over a misty
 * landscape. All artwork is decorative.
 */
export function MeditationPanels() {
  return (
    <div className="relative isolate mt-10 lg:mt-12">
      {/* Very faint flowing shapes behind the two panels (decorative). */}
      <MistyRange
        gold={false}
        className="absolute inset-x-0 -top-10 -z-10 h-[120%] w-full opacity-40"
      />
      <BreathWaves className="absolute inset-x-0 top-1/3 -z-10 h-24 w-full opacity-60" />

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)] lg:gap-6">
        <section
          aria-labelledby="why-meditation-heading"
          className="relative overflow-hidden rounded-[1.5rem] border border-[#e7e4da] bg-[linear-gradient(110deg,#fcfaf5_0%,#f8f4ea_55%,#e9f0e5_100%)] px-5 py-6 shadow-[0_12px_30px_-20px_rgb(20_59_47/0.35)] sm:px-8 lg:py-7 lg:pl-40"
        >
          <BroadLeaves className="absolute -bottom-6 -left-6 hidden h-48 w-40 lg:block" />
          <h2
            id="why-meditation-heading"
            className="font-serif text-2xl font-semibold tracking-tight text-[#143b2f] sm:text-[1.85rem]"
          >
            Why practice meditation?
          </h2>
          <ul
            role="list"
            className="mt-4 grid gap-4 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-[#d9d6ca]"
          >
            {POINTS.map(({ title, text, Icon }) => (
              <li key={title} className="sm:px-5 sm:first:pl-0 sm:last:pr-0">
                <p className="flex items-center gap-2 font-serif text-lg font-semibold text-[#143b2f]">
                  <Icon className="h-6 w-6 shrink-0 text-[#275743]" />
                  {title}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#173229]/80">{text}</p>
              </li>
            ))}
          </ul>
        </section>

        <figure className="relative flex min-h-[11rem] flex-col items-center justify-center overflow-hidden rounded-[1.5rem] border border-[#dfe7e1] bg-[linear-gradient(180deg,#e9f2ef_0%,#dfece8_60%,#d9ebe8_100%)] px-6 py-7 text-center shadow-[0_12px_30px_-20px_rgb(20_59_47/0.35)]">
          <MistyRange className="absolute inset-x-0 bottom-0 h-2/3 w-full" />
          <span
            aria-hidden="true"
            className="relative font-serif text-5xl leading-none font-semibold text-gold-500"
          >
            &ldquo;
          </span>
          <blockquote className="relative mt-1 max-w-md font-serif text-xl leading-snug text-[#143b2f] italic sm:text-2xl">
            <p>&ldquo;A few mindful minutes can create space for a calmer day.&rdquo;</p>
          </blockquote>
          <span aria-hidden="true" className="relative mt-4 h-px w-16 bg-gold-400" />
        </figure>
      </div>
    </div>
  );
}
