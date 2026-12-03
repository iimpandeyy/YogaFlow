import Image, { getImageProps } from "next/image";
import Link from "next/link";
import type { ComponentType } from "react";
import { preload } from "react-dom";
import { focusRing } from "@/components/layout/focus-ring";
import { ArrowRightIcon, HeartIcon, RoutineIcon } from "@/components/layout/icons";
import { pageContainer } from "@/components/layout/page-header";
import { AiVisualLabel } from "@/components/practice/practice-labels";
import { TYPE_ICON, typeTheme } from "@/components/practice/type-theme";
import type { PracticeType } from "@/lib/content";

type Entry = {
  href: string;
  label: string;
  description: string;
};

type PracticeArea = Entry & {
  type: PracticeType;
  /** Decorative illustration from the existing practice images (alt="" here). */
  image: string;
};

// Practice areas from SDD §2.2 / §6.1. Descriptions paraphrase the SDD MVP scope only.
const PRACTICE_AREAS: readonly PracticeArea[] = [
  {
    href: "/yoga",
    label: "Yoga",
    type: "Yoga",
    description: "Browse a curated set of yoga poses.",
    image: "/images/practices/warrior-ii.svg",
  },
  {
    href: "/breathwork",
    label: "Breathwork",
    type: "Breathwork",
    description: "Explore beginner-friendly breathing exercises.",
    image: "/images/practices/box-breathing.svg",
  },
  {
    href: "/meditation",
    label: "Meditation",
    type: "Meditation",
    description: "Read guided meditation practice descriptions.",
    image: "/images/practices/breath-awareness-meditation.svg",
  },
];

const SAVED: readonly (Entry & { Icon: ComponentType<{ className?: string }> })[] = [
  {
    href: "/favorites",
    label: "Favorites",
    description: "Return to practices you saved.",
    Icon: HeartIcon,
  },
  {
    href: "/routine",
    label: "Routine",
    description: "Review the practices in your routine.",
    Icon: RoutineIcon,
  },
];

/**
 * Home hero image (#57): one owner-provided AI scene, art-directed into two crops that contain only
 * the person and the studio (the image-crops.json crop config), so none of the image's own rendered text
 * shows next to the real headline. Sizes are the actual WebP sizes (docs/image-provenance.json).
 * Decorative (alt=""): the real headline and supporting text carry the meaning.
 */
const HERO_DESKTOP = { src: "/images/home/home-hero-desktop.webp", width: 852, height: 941 };
const HERO_MOBILE = { src: "/images/home/home-hero-mobile.webp", width: 941, height: 774 };
/** The desktop crop is used from the `md` breakpoint (two-column hero) up. */
const HERO_DESKTOP_MEDIA = "(min-width: 768px)";
const HERO_DESKTOP_SIZES = "(min-width: 1280px) 520px, 45vw";
const HERO_MOBILE_SIZES = "(min-width: 640px) 576px, calc(100vw - 2rem)";

function HeroImage() {
  const desktop = getImageProps({
    ...HERO_DESKTOP,
    alt: "",
    sizes: HERO_DESKTOP_SIZES,
  }).props;
  const mobile = getImageProps({
    ...HERO_MOBILE,
    alt: "",
    sizes: HERO_MOBILE_SIZES,
  }).props;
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
    <div className="relative aspect-[941/774] w-full max-w-xl overflow-hidden rounded-3xl bg-sand-100 shadow-card ring-1 ring-black/5 motion-safe:animate-enter md:aspect-[852/941] md:max-w-none">
      <picture>
        <source media={HERO_DESKTOP_MEDIA} srcSet={desktop.srcSet} sizes={HERO_DESKTOP_SIZES} />
        <img
          {...mobile}
          alt=""
          loading="eager"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover"
        />
      </picture>
      {/*
        Unreviewed AI imagery keeps its visible label (RC-11). Top right keeps it clear of the face
        in both crops. The image is decorative, so the label is hidden from assistive tech.
      */}
      <span aria-hidden="true" className="absolute top-2 right-2">
        <AiVisualLabel />
      </span>
    </div>
  );
}

const primaryButton = `inline-flex min-h-11 items-center gap-2 rounded-full bg-sage-700 px-5 py-2.5 font-semibold text-white shadow-card transition-colors duration-150 hover:bg-sage-800 ${focusRing}`;
const secondaryButton = `inline-flex min-h-11 items-center gap-2 rounded-full border border-sage-200 bg-white/80 px-4 py-2.5 font-semibold text-sage-800 transition-colors duration-150 hover:border-sage-700 hover:bg-white ${focusRing}`;

function PracticeAreaCard({ area }: { area: PracticeArea }) {
  const theme = typeTheme(area.type);
  const Icon = TYPE_ICON[area.type];
  return (
    <li className="min-w-0">
      <Link
        href={area.href}
        className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-sand-200 bg-white shadow-card transition-[box-shadow,border-color,translate] duration-200 ease-out hover:border-sage-200 hover:shadow-lift motion-safe:hover:-translate-y-1 ${focusRing}`}
      >
        <div className="flex flex-1 flex-col p-5">
          <h3 className="flex items-center gap-2.5 font-serif text-2xl font-semibold text-ink">
            <span
              className={`inline-flex h-9 w-9 items-center justify-center rounded-xl ${theme.iconWrap}`}
            >
              <Icon className="h-5 w-5" />
            </span>
            {area.label}
          </h3>
          <p className="mt-2 leading-relaxed text-muted">{area.description}</p>
          <span
            className={`mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold ${theme.text}`}
          >
            Explore
            <ArrowRightIcon className="h-4 w-4 motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:translate-x-0.5" />
          </span>
        </div>
        {/* Shown first, but after the text in the link name, so the name starts with the label. */}
        <div className={`relative order-first aspect-[16/10] overflow-hidden ${theme.surface}`}>
          <Image
            src={area.image}
            alt=""
            width={640}
            height={480}
            sizes="(min-width: 1024px) 360px, (min-width: 640px) 33vw, 100vw"
            className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out motion-safe:group-hover:scale-[1.03]"
          />
          {/*
            The illustrations are AI-made and not yet reviewed (RC-11), so the label stays visible.
            The image itself is decorative (alt=""), so its label is hidden from assistive tech to
            keep the link's accessible name to the category and its description.
          */}
          <span aria-hidden="true" className="absolute top-2 left-2">
            <AiVisualLabel />
          </span>
        </div>
      </Link>
    </li>
  );
}

export default function HomePage() {
  return (
    <div>
      <section className="relative overflow-hidden border-b border-sand-200 bg-gradient-to-br from-sage-100 via-sand-50 to-breath-50">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-calm-100/70 blur-3xl"
        />
        <div
          className={`${pageContainer} relative grid items-center gap-10 py-12 sm:py-16 md:grid-cols-[1.1fr_1fr] md:gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-14 lg:py-20`}
        >
          <div className="motion-safe:animate-enter">
            <p className="text-sm font-semibold tracking-wide text-sage-700">
              Yoga · Breathwork · Meditation
            </p>
            <h1 className="mt-3 font-serif text-5xl font-semibold tracking-tight text-ink sm:text-6xl">
              YogaFlow
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
              Discover yoga, breathwork, and meditation practices in one simple library.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/yoga" className={primaryButton}>
                Browse Yoga
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <Link href="/breathwork" className={secondaryButton}>
                Browse Breathwork
              </Link>
              <Link href="/meditation" className={secondaryButton}>
                Browse Meditation
              </Link>
            </div>
          </div>
          <HeroImage />
        </div>
      </section>

      <div className={`${pageContainer} py-12 sm:py-16`}>
        <section aria-labelledby="practice-areas-heading">
          <h2
            id="practice-areas-heading"
            className="font-serif text-3xl font-semibold tracking-tight text-ink"
          >
            Explore practices
          </h2>
          <ul role="list" className="mt-6 grid gap-5 sm:grid-cols-3 lg:gap-7">
            {PRACTICE_AREAS.map((area) => (
              <PracticeAreaCard key={area.href} area={area} />
            ))}
          </ul>
        </section>

        <section
          aria-labelledby="saved-heading"
          className="mt-14 rounded-3xl border border-sand-200 bg-sand-100 p-5 sm:p-8"
        >
          <h2
            id="saved-heading"
            className="font-serif text-3xl font-semibold tracking-tight text-ink"
          >
            Your saved practices
          </h2>
          <ul role="list" className="mt-6 grid gap-4 sm:grid-cols-2">
            {SAVED.map(({ Icon, ...entry }) => (
              <li key={entry.href} className="min-w-0">
                <Link
                  href={entry.href}
                  className={`group flex h-full items-center gap-4 rounded-2xl border border-sand-200 bg-white p-5 shadow-card transition-[box-shadow,border-color] duration-200 hover:border-sage-200 hover:shadow-lift ${focusRing}`}
                >
                  <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sand-100 text-clay-700 ring-1 ring-sand-200">
                    <Icon className="h-6 w-6" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-serif text-xl font-semibold text-ink">{entry.label}</h3>
                    <p className="mt-0.5 text-muted">{entry.description}</p>
                  </div>
                  <ArrowRightIcon className="h-5 w-5 text-sage-700 motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:translate-x-0.5" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
