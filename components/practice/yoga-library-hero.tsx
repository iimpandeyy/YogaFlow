import Image from "next/image";
import { YogaIcon } from "@/components/layout/icons";
import { LeafSprig, LotusLine, yogaContainer } from "./yoga-decor";

/**
 * Asymmetric organic frame for the Tree Pose image: the left side sweeps in a wide curve (most
 * of all at the top left), the right corners are softer.
 */
const FRAME_SHAPE = "rounded-[34%_20%_18%_26%/50%_32%_30%_40%]";

/**
 * The hero's right-side artwork (decorative, md and up), drawn as one SVG stretched over the
 * right part of the hero: a pale sage under-layer, a deep forest leaf-like mass that sweeps in
 * from the top, bulges toward the text around the middle and returns to the bottom, and a thin
 * gold contour following its edge.
 */
function HeroArtwork() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 900 400"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-y-0 right-0 -z-10 hidden h-full w-[50%] md:block lg:w-[58%] min-[87.5rem]:w-[60%]"
    >
      <defs>
        <radialGradient id="yoga-hero-forest" cx="0.3" cy="0.45" r="0.75">
          <stop offset="0" stopColor="#1f4d3b" />
          <stop offset="0.45" stopColor="#123d2d" />
          <stop offset="1" stopColor="#0e3326" />
        </radialGradient>
        <linearGradient id="yoga-hero-sage" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#dce3d5" stopOpacity="0.55" />
          <stop offset="0.25" stopColor="#dce3d5" stopOpacity="0.95" />
          <stop offset="1" stopColor="#dce3d5" />
        </linearGradient>
        <filter id="yoga-hero-soft" x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>
      {/* Sage / cream secondary layer, softly blurred where it meets the cream. */}
      <path
        d="M118 -10 C 52 30 12 92 20 150 C 30 250 118 338 190 410 L 910 410 L 910 -10 Z"
        fill="url(#yoga-hero-sage)"
        filter="url(#yoga-hero-soft)"
      />
      {/* Main forest mass. */}
      <path
        d="M167 0 C 110 30 70 80 75 130 C 82 230 170 330 249 400 L 900 400 L 900 0 Z"
        fill="url(#yoga-hero-forest)"
      />
      {/* A faint inner fold for depth. */}
      <path
        d="M232 0 C 182 40 150 92 156 150 C 164 236 236 326 300 400"
        fill="none"
        stroke="#0b2b20"
        strokeOpacity="0.35"
        strokeWidth="18"
        vectorEffect="non-scaling-stroke"
        filter="url(#yoga-hero-soft)"
      />
      {/* Gold contour along the forest edge. */}
      <path
        d="M153 0 C 96 31 56 81 61 132 C 68 232 156 332 234 400"
        fill="none"
        stroke="#c99a45"
        strokeOpacity="0.8"
        strokeWidth="1.25"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

/**
 * Yoga Library hero: cream text side and a composed right-side artwork (sage layer, forest leaf
 * mass, gold contour, gold lotus, Tree Pose in an asymmetric gold-edged frame). The h1 names the
 * page; all imagery and shapes are decorative. `count` is the number of Yoga practices from the
 * data-access layer, or null when the list could not be loaded (then no number is shown).
 *
 * The bottom padding leaves room for the floating filter panel, which overlaps the hero.
 */
export function YogaLibraryHero({ count }: { count: number | null }) {
  const countLabel = count === null ? null : `${count} ${count === 1 ? "Practice" : "Practices"}`;
  return (
    <section
      aria-labelledby="yoga-library-heading"
      className="relative isolate overflow-hidden bg-[linear-gradient(100deg,#f8f3e9_0%,var(--color-sand-100)_45%,#efe8da_100%)]"
    >
      <HeroArtwork />
      {/* Pale botanical leaves entering from the upper-left edge (decorative, clear of the text). */}
      <LeafSprig
        tone="light"
        className="absolute -top-4 -left-10 -z-10 hidden w-24 rotate-[-6deg] opacity-50 lg:block min-[87.5rem]:w-28"
      />
      <LeafSprig
        tone="light"
        className="absolute -top-10 left-2 -z-10 hidden w-16 rotate-[-34deg] opacity-35 min-[87.5rem]:block"
      />
      {/* Soft leaf over the forest at the lower right (decorative). */}
      <LeafSprig
        tone="light"
        className="absolute -right-8 bottom-6 -z-10 hidden w-28 scale-x-[-1] rotate-[20deg] opacity-40 blur-[1px] lg:block"
      />

      <div
        className={`${yogaContainer} grid grid-cols-[minmax(0,1fr)] items-center gap-8 pt-9 pb-24 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-6 md:pt-6 md:pb-16 lg:pt-5 lg:pb-14 min-[87.5rem]:pt-3 min-[87.5rem]:pb-[3.25rem]`}
      >
        <div className="relative motion-safe:animate-enter lg:pl-8">
          <p className="flex items-center gap-4 text-xs font-semibold tracking-[0.32em] text-forest-900 uppercase sm:text-sm">
            Yoga Library
            <span
              aria-hidden="true"
              className="h-px w-16 bg-gradient-to-r from-gold-400 to-transparent sm:w-20"
            />
          </p>
          <h1
            id="yoga-library-heading"
            className="mt-3 font-serif text-6xl leading-[0.92] font-semibold tracking-tight text-forest-900 sm:text-7xl lg:text-[5.25rem]"
          >
            Yoga
          </h1>
          <p className="mt-3 font-serif text-xl text-sage-700 italic sm:text-2xl lg:text-[1.5rem] min-[87.5rem]:text-[1.75rem]">
            Move with strength, balance &amp; intention.
          </p>
          <p className="mt-2 max-w-xl leading-relaxed text-ink lg:max-w-[31rem] min-[87.5rem]:max-w-xl">
            {count === null
              ? "Explore guided practices for mobility, strength, balance and recovery."
              : `Explore ${count} guided practices for mobility, strength, balance and recovery.`}
          </p>
          {countLabel ? (
            <p className="mt-4 inline-flex items-center gap-2.5 rounded-full bg-forest-900 px-5 py-2.5 text-base font-semibold text-sand-50 shadow-[0_8px_20px_-10px_rgb(13_31_25/0.7)] ring-1 ring-gold-400/60">
              <YogaIcon className="h-5 w-5 text-gold-300" />
              {countLabel}
            </p>
          ) : null}
        </div>

        <div className="relative mx-auto w-full max-w-[22rem] motion-safe:animate-enter sm:max-w-md md:mx-0 md:ml-auto md:max-w-[19rem] lg:mr-2 lg:max-w-[28rem] min-[87.5rem]:max-w-[30rem]">
          {/* Mobile: a simple forest backdrop stands in for the artwork. */}
          <div
            aria-hidden="true"
            className="absolute inset-x-[-0.75rem] inset-y-[-0.75rem] -z-10 rounded-[2.5rem] bg-[radial-gradient(ellipse_at_40%_50%,#1d4a39_0%,#0e3326_100%)] md:hidden"
          />
          {/* Gold lotus with dots, in the forest between the text and the image. */}
          <LotusLine className="absolute top-1/2 right-full mr-7 hidden h-40 w-[4.25rem] -translate-y-1/2 text-gold-400 lg:block min-[87.5rem]:mr-10" />
          <div
            className={`relative aspect-[4/3] w-full overflow-hidden ${FRAME_SHAPE} border border-gold-400 shadow-[0_18px_40px_-20px_rgb(0_0_0/0.6)] md:aspect-[1.42]`}
          >
            <Image
              src="/images/practices/tree-pose.webp"
              alt=""
              width={1280}
              height={960}
              sizes="(min-width: 1400px) 480px, (min-width: 1024px) 448px, (min-width: 768px) 304px, 448px"
              preload
              className="h-full w-full object-cover object-[50%_25%]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
