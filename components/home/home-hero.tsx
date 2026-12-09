import { getImageProps } from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { preload } from "react-dom";
import { PracticeCount } from "@/components/home/practice-count";
import { ArrowRightIcon } from "@/components/layout/icons";
import { pageContainer } from "@/components/layout/page-header";
import { TYPE_ICON } from "@/components/practice/type-theme";
import type { PracticeType } from "@/lib/content";

/**
 * Home hero scene (#57). One full-bleed, decorative photograph (alt=""): the headline and
 * supporting text carry the meaning. Desktop uses the wide scene with the subject on the right
 * and the text over the left; mobile uses the portrait scene below the text. Dark-green gradients
 * are applied only where text sits, for readability.
 *
 * To swap in a new cinematic hero, replace the two WebP files (via `npm run images:prepare`) and
 * update the sizes and `HERO_FOCUS` below; nothing else depends on the image.
 */
export const HERO_DESKTOP = {
  src: "/images/home/home-hero-desktop.webp",
  width: 1672,
  height: 941,
};
export const HERO_MOBILE = { src: "/images/home/home-hero-mobile.webp", width: 1122, height: 1402 };
/** Where the subject sits, so `object-cover` keeps it in frame (desktop, mobile). */
const HERO_FOCUS = "object-[50%_30%] md:object-[100%_15%] lg:object-[78%_15%]";
/** The wide scene is used from the `md` breakpoint (text over the image) up. */
const HERO_DESKTOP_MEDIA = "(min-width: 768px)";
const HERO_DESKTOP_SIZES = "100vw";
const HERO_MOBILE_SIZES = "100vw";

const STATS: readonly { type: PracticeType; href: string }[] = [
  { type: "Yoga", href: "/yoga" },
  { type: "Breathwork", href: "/breathwork" },
  { type: "Meditation", href: "/meditation" },
];

const onDarkFocus =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-300";

function HeroScene() {
  const desktop = getImageProps({ ...HERO_DESKTOP, alt: "", sizes: HERO_DESKTOP_SIZES }).props;
  const mobile = getImageProps({ ...HERO_MOBILE, alt: "", sizes: HERO_MOBILE_SIZES }).props;
  // The hero is the Largest Contentful Paint image: preload only the version each viewport uses.
  preload(desktop.src, {
    as: "image",
    imageSrcSet: desktop.srcSet,
    imageSizes: HERO_DESKTOP_SIZES,
    media: HERO_DESKTOP_MEDIA,
    fetchPriority: "high",
  });
  preload(mobile.src, {
    as: "image",
    imageSrcSet: mobile.srcSet,
    imageSizes: HERO_MOBILE_SIZES,
    media: "(max-width: 767.98px)",
    fetchPriority: "high",
  });
  return (
    <div
      aria-hidden="true"
      className="absolute inset-x-0 bottom-0 h-[26rem] sm:h-[32rem] md:inset-y-0 md:h-auto"
    >
      <picture>
        <source media={HERO_DESKTOP_MEDIA} srcSet={desktop.srcSet} sizes={HERO_DESKTOP_SIZES} />
        <img
          {...mobile}
          alt=""
          loading="eager"
          fetchPriority="high"
          className={`absolute inset-0 h-full w-full object-cover motion-safe:animate-hero-in ${HERO_FOCUS}`}
        />
      </picture>
      {/* Readability: mobile fades the scene up into the text; desktop darkens the text side only. */}
      <div className="absolute inset-0 bg-gradient-to-b from-forest-900 from-5% via-forest-900/40 via-40% to-forest-950/50 md:hidden" />
      <div className="absolute inset-0 hidden bg-[linear-gradient(90deg,var(--color-forest-950)_0%,rgb(13_31_25/0.92)_34%,rgb(13_31_25/0.6)_52%,rgb(13_31_25/0.1)_70%,transparent_82%)] md:block lg:bg-[linear-gradient(90deg,var(--color-forest-950)_0%,rgb(13_31_25/0.92)_28%,rgb(13_31_25/0.55)_48%,rgb(13_31_25/0.08)_68%,transparent_80%)]" />
      {/* A soft warm grade and a gentle floor fade tie the photo into the forest palette. */}
      <div className="absolute inset-0 hidden bg-[linear-gradient(180deg,rgb(220_180_106/0.10)_0%,transparent_40%,rgb(13_31_25/0.45)_100%)] md:block" />
    </div>
  );
}

export function HomeHero() {
  return (
    <section
      aria-labelledby="home-hero-heading"
      className="relative isolate overflow-hidden bg-forest-900 text-white"
    >
      <HeroScene />
      <div
        className={`${pageContainer} relative pt-12 pb-[22rem] sm:pt-16 sm:pb-[27rem] md:flex md:min-h-[34rem] md:items-center md:py-16 lg:min-h-[38rem] xl:min-h-[40rem]`}
      >
        <div className="max-w-xl motion-safe:animate-[enter_0.7s_cubic-bezier(0.2,0.7,0.2,1)_both] md:max-w-[26rem] lg:max-w-xl">
          <p className="text-xs font-semibold tracking-[0.22em] text-gold-300 uppercase sm:text-sm md:text-xs md:tracking-[0.18em] lg:text-sm lg:tracking-[0.28em]">
            Move • Breathe • Meditate • Reset
          </p>
          <h1
            id="home-hero-heading"
            className="mt-5 font-serif text-6xl leading-none font-semibold tracking-tight text-sand-50 sm:text-7xl lg:text-8xl"
          >
            Yoga<span className="font-normal text-sage-200 italic">Flow</span>
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-sand-100/90 sm:text-xl">
            A simple space to build strength, calm your mind, and restore balance.
          </p>
          <Link
            href="/yoga"
            className={`group mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-sage-600 px-7 py-3 text-base font-semibold text-white shadow-[0_10px_30px_-12px_rgb(13_31_25/0.9)] ring-1 ring-white/15 transition-[background-color,box-shadow,translate] duration-200 hover:bg-sage-700 hover:shadow-[0_14px_34px_-12px_rgb(13_31_25/0.95)] motion-safe:hover:-translate-y-0.5 ${onDarkFocus}`}
          >
            Start Your Practice
            <ArrowRightIcon className="h-4 w-4 motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:translate-x-0.5" />
          </Link>
          <ul
            role="list"
            className="mt-10 grid max-w-md grid-cols-3 md:max-w-[22rem] lg:max-w-md divide-x divide-white/15 rounded-2xl border border-white/10 bg-forest-950/45 py-4 backdrop-blur-sm"
          >
            {STATS.map(({ type, href }) => {
              const Icon = TYPE_ICON[type];
              return (
                <li key={type} className="min-w-0">
                  <Link
                    href={href}
                    className={`group flex flex-col items-center gap-1 rounded-xl px-2 text-center transition-colors duration-200 hover:text-gold-300 ${onDarkFocus}`}
                  >
                    <Icon className="h-6 w-6 text-gold-400 motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:-translate-y-0.5" />
                    <span className="mt-1 text-sm font-semibold text-sand-50 sm:text-base">
                      {type}
                    </span>
                    {/* Streams in after the page; if the read fails no count is shown. */}
                    <Suspense fallback={null}>
                      <PracticeCount
                        type={type}
                        titleCase
                        className="text-xs text-sand-100/80 sm:text-sm"
                      />
                    </Suspense>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
