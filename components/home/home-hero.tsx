import { getImageProps } from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { preload } from "react-dom";
import { PracticeCount } from "@/components/home/practice-count";
import { Landscape, SunriseGlow } from "@/components/home/landscape";
import { ArrowRightIcon } from "@/components/layout/icons";
import { pageContainer } from "@/components/layout/page-header";
import { TYPE_ICON } from "@/components/practice/type-theme";
import type { PracticeType } from "@/lib/content";

/**
 * Home hero image (#57): two owner-provided AI scenes (desktop and mobile), each cropped to the
 * person and the studio by the image-crops.json crop config. Sizes are the actual WebP sizes
 * (docs/image-provenance.json). Decorative (alt=""): the headline and supporting text carry the
 * meaning. The image is shown whole (`object-contain`, never stretched) and its edges are faded
 * into the forest background with a mask, so a wider landscape asset can replace it later by
 * changing only these constants.
 */
const HERO_DESKTOP = { src: "/images/home/home-hero-desktop.webp", width: 852, height: 941 };
const HERO_MOBILE = { src: "/images/home/home-hero-mobile.webp", width: 941, height: 774 };
/** The desktop crop is used from the `md` breakpoint (two-column hero) up. */
const HERO_DESKTOP_MEDIA = "(min-width: 768px)";
const HERO_DESKTOP_SIZES = "(min-width: 1280px) 560px, 46vw";
const HERO_MOBILE_SIZES = "(min-width: 640px) 576px, calc(100vw - 2rem)";

const STATS: readonly { type: PracticeType; href: string }[] = [
  { type: "Yoga", href: "/yoga" },
  { type: "Breathwork", href: "/breathwork" },
  { type: "Meditation", href: "/meditation" },
];

const onDarkFocus =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-300";

function HeroImage() {
  const desktop = getImageProps({ ...HERO_DESKTOP, alt: "", sizes: HERO_DESKTOP_SIZES }).props;
  const mobile = getImageProps({ ...HERO_MOBILE, alt: "", sizes: HERO_MOBILE_SIZES }).props;
  // The hero is the Largest Contentful Paint image: preload only the crop each viewport uses.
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
    <div className="relative mx-auto w-full max-w-xl motion-safe:animate-[enter_0.8s_cubic-bezier(0.2,0.7,0.2,1)_0.1s_both] md:max-w-none">
      {/* Halo behind the subject (decorative). */}
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 200 200"
        className="pointer-events-none absolute top-[2%] left-1/2 hidden w-[78%] -translate-x-1/2 text-gold-400/45 md:block"
        fill="none"
        stroke="currentColor"
      >
        <circle cx="100" cy="100" r="96" strokeWidth="0.8" />
        <circle cx="100" cy="100" r="88" strokeWidth="0.4" strokeDasharray="2 5" />
      </svg>
      <div className="relative aspect-[941/774] w-full [mask-image:radial-gradient(closest-side,#000_62%,transparent_100%)] md:aspect-[852/941]">
        <picture>
          <source media={HERO_DESKTOP_MEDIA} srcSet={desktop.srcSet} sizes={HERO_DESKTOP_SIZES} />
          <img
            {...mobile}
            alt=""
            loading="eager"
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-contain"
          />
        </picture>
        {/* Warm wash so the cream studio sits in the forest-and-sunrise palette. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-forest-900/70 via-transparent to-gold-400/10"
        />
      </div>
    </div>
  );
}

export function HomeHero() {
  return (
    <section
      aria-labelledby="home-hero-heading"
      className="relative isolate overflow-hidden bg-forest-900 bg-[radial-gradient(ellipse_at_80%_10%,#2a4a3c_0%,transparent_55%),linear-gradient(160deg,#142b23_0%,#0d1f19_100%)] text-white"
    >
      <SunriseGlow className="-top-24 right-[6%] h-80 w-80 md:h-[28rem] md:w-[28rem]" />
      <Landscape className="h-24 sm:h-32 md:h-40" />
      <div
        className={`${pageContainer} relative grid grid-cols-[minmax(0,1fr)] items-center gap-8 pt-12 pb-20 sm:pt-16 md:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] md:gap-10 md:pb-24 lg:gap-14 lg:pt-14 lg:pb-28`}
      >
        <div className="motion-safe:animate-[enter_0.7s_cubic-bezier(0.2,0.7,0.2,1)_both]">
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
            className={`group mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-sage-600 px-7 py-3 text-base font-semibold text-white shadow-[0_10px_30px_-10px_rgb(59_112_88/0.8)] ring-1 ring-white/15 transition-[background-color,box-shadow,translate] duration-200 hover:bg-sage-700 hover:shadow-[0_14px_34px_-10px_rgb(59_112_88/0.9)] motion-safe:hover:-translate-y-0.5 ${onDarkFocus}`}
          >
            Start Your Practice
            <ArrowRightIcon className="h-4 w-4 motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:translate-x-0.5" />
          </Link>
          <ul
            role="list"
            className="mt-10 grid max-w-md grid-cols-3 divide-x divide-white/15 rounded-2xl border border-white/10 bg-white/[0.04] py-4 backdrop-blur-sm"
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
        <HeroImage />
      </div>
    </section>
  );
}
