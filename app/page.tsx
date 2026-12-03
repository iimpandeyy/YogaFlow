import Image, { getImageProps } from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import type { ComponentType } from "react";
import { preload } from "react-dom";
import { focusRing } from "@/components/layout/focus-ring";
import { ArrowRightIcon, HeartIcon, RoutineIcon } from "@/components/layout/icons";
import { pageContainer } from "@/components/layout/page-header";
import { AiVisualLabel } from "@/components/practice/practice-labels";
import { TYPE_ICON, typeTheme } from "@/components/practice/type-theme";
import { listPractices, PRACTICE_TYPES, type PracticeType } from "@/lib/content";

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

type PracticeCounts = Partial<Record<PracticeType, number>>;

/**
 * Number of practices in each library, read through the data-access layer. Best effort only: a
 * type whose read fails is left out, and Home then simply shows no count for it. Home never shows
 * an error because of these counts.
 */
async function loadPracticeCounts(): Promise<PracticeCounts> {
  try {
    const results = await Promise.all(PRACTICE_TYPES.map((type) => listPractices(type)));
    const counts: PracticeCounts = {};
    PRACTICE_TYPES.forEach((type, index) => {
      const result = results[index];
      if (result.ok) counts[type] = result.data.length;
    });
    return counts;
  } catch {
    return {};
  }
}

function practiceCountLabel(count: number): string {
  return `${count} ${count === 1 ? "practice" : "practices"}`;
}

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
const HERO_DESKTOP_SIZES = "(min-width: 1280px) 600px, 46vw";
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
    <div className="relative w-full max-w-xl motion-safe:animate-enter md:max-w-none">
      {/* Decorative offset panel behind the photo (two-column layout only). */}
      <div
        aria-hidden="true"
        className="absolute top-8 -right-3 -bottom-5 left-8 hidden rounded-[2.25rem] bg-sage-200/70 md:block lg:top-10 lg:-right-5 lg:-bottom-6 lg:left-10"
      />
      <div
        aria-hidden="true"
        className="absolute -top-5 -left-5 hidden h-20 w-20 rounded-full border border-clay-500/40 md:block lg:h-24 lg:w-24"
      />
      <div className="relative aspect-[941/774] w-full overflow-hidden rounded-3xl bg-sand-100 shadow-card ring-1 ring-black/5 md:aspect-auto md:h-[440px] md:rounded-[2rem] md:shadow-lift lg:h-[520px] xl:h-[600px] min-[1400px]:h-[630px]">
        <picture>
          <source media={HERO_DESKTOP_MEDIA} srcSet={desktop.srcSet} sizes={HERO_DESKTOP_SIZES} />
          <img
            {...mobile}
            alt=""
            loading="eager"
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover md:object-[32%_40%]"
          />
        </picture>
        {/*
          Unreviewed AI imagery keeps its visible label (RC-11). Top right keeps it clear of the face
          in both crops. The image is decorative, so the label is hidden from assistive tech.
        */}
        <span aria-hidden="true" className="absolute top-2 right-2 md:top-3.5 md:right-3.5">
          <AiVisualLabel />
        </span>
      </div>
    </div>
  );
}

const primaryButton = `inline-flex min-h-12 items-center gap-2 rounded-full bg-sage-700 px-6 py-3 text-base font-semibold text-white shadow-card transition-[background-color,box-shadow] duration-200 hover:bg-sage-800 hover:shadow-lift ${focusRing}`;
const secondaryButton = `group inline-flex min-h-12 items-center gap-1.5 rounded-full px-4 py-3 font-semibold text-sage-800 transition-colors duration-200 hover:bg-white/80 hover:text-sage-900 ${focusRing}`;

function PracticeAreaCard({ area, count }: { area: PracticeArea; count: number | undefined }) {
  const theme = typeTheme(area.type);
  const Icon = TYPE_ICON[area.type];
  return (
    <li className="min-w-0">
      <Link
        href={area.href}
        className={`group flex h-full flex-col overflow-hidden rounded-[1.5rem] sm:flex-row lg:flex-col border border-sand-200 bg-white shadow-card transition-[box-shadow,border-color,translate] duration-300 ease-out hover:border-sage-200 hover:shadow-lift motion-safe:hover:-translate-y-1 ${focusRing}`}
      >
        <div className="flex flex-1 flex-col p-6 lg:p-7">
          <h3 className="flex items-center gap-3 font-serif text-2xl font-semibold tracking-tight text-ink lg:text-[1.75rem]">
            <span
              className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${theme.iconWrap}`}
            >
              <Icon className="h-5 w-5" />
            </span>
            {area.label}
          </h3>
          <p className="mt-3 leading-relaxed text-muted">{area.description}</p>
          <div className="mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-2 pt-6">
            {count !== undefined ? (
              <span className="text-sm font-medium text-muted">{practiceCountLabel(count)}</span>
            ) : null}
            <span
              className={`ml-auto inline-flex items-center gap-1.5 rounded-full px-1 text-sm font-semibold ${theme.text}`}
            >
              {`Browse ${area.label}`}
              <ArrowRightIcon className="h-4 w-4 motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:translate-x-1" />
            </span>
          </div>
        </div>
        {/* Shown first, but after the text in the link name, so the name starts with the label. */}
        <div
          className={`relative order-first aspect-[4/3] overflow-hidden sm:aspect-auto sm:w-[42%] sm:shrink-0 lg:aspect-[4/3] lg:w-auto ${theme.surface}`}
        >
          <Image
            src={area.image}
            alt=""
            width={640}
            height={480}
            sizes="(min-width: 1280px) 400px, (min-width: 1024px) 31vw, (min-width: 640px) 42vw, 100vw"
            className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out motion-safe:group-hover:scale-[1.04]"
          />
          {/*
            The illustrations are AI-made and not yet reviewed (RC-11), so the label stays visible.
            The image itself is decorative (alt=""), so its label is hidden from assistive tech to
            keep the link's accessible name to the category and its description.
          */}
          <span aria-hidden="true" className="absolute top-3 left-3">
            <AiVisualLabel />
          </span>
        </div>
      </Link>
    </li>
  );
}

export default async function HomePage() {
  // Per-request rendering for the Supabase-backed practice counts (ARCHITECTURE §10 item 1).
  await connection();
  const counts = await loadPracticeCounts();

  return (
    <div>
      <section className="relative overflow-hidden border-b border-sand-200 bg-gradient-to-br from-sage-100 via-sand-50 to-breath-50 md:bg-none md:bg-sand-50">
        {/* Decorative soft sage panel behind the image column (two-column layout only). */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-[38%] rounded-bl-[5rem] bg-sage-100 md:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-calm-100/70 blur-3xl md:hidden"
        />
        <div
          className={`${pageContainer} relative grid items-center gap-10 py-12 sm:py-16 md:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)] md:gap-12 md:py-14 lg:gap-16 lg:py-16`}
        >
          <div className="motion-safe:animate-enter">
            <p className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3.5 py-1.5 text-sm font-semibold tracking-wide text-sage-700 ring-1 ring-sage-200">
              Yoga · Breathwork · Meditation
            </p>
            <h1 className="mt-5 font-serif text-5xl font-semibold tracking-tight text-ink sm:text-6xl lg:text-7xl xl:text-[5.25rem] xl:leading-none">
              YogaFlow
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted sm:text-xl lg:mt-6 lg:text-[1.375rem] lg:leading-relaxed">
              Discover yoga, breathwork, and meditation practices in one simple library.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-2 gap-y-3 lg:mt-10">
              <Link href="/yoga" className={`${primaryButton} mr-2`}>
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

      <div className={`${pageContainer} py-14 sm:py-20`}>
        <section aria-labelledby="practice-areas-heading">
          <h2
            id="practice-areas-heading"
            className="font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
          >
            Explore practices
          </h2>
          <ul role="list" className="mt-8 grid gap-6 lg:mt-10 lg:grid-cols-3 lg:gap-8">
            {PRACTICE_AREAS.map((area) => (
              <PracticeAreaCard key={area.href} area={area} count={counts[area.type]} />
            ))}
          </ul>
        </section>

        <section
          aria-labelledby="saved-heading"
          className="mt-16 grid gap-8 rounded-[2rem] bg-sage-800 p-6 text-white shadow-card sm:mt-20 sm:p-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.4fr)] lg:items-center lg:gap-12 lg:p-12"
        >
          <div>
            <h2
              id="saved-heading"
              className="font-serif text-3xl font-semibold tracking-tight text-white sm:text-4xl"
            >
              Your saved practices
            </h2>
            <p className="mt-4 max-w-md leading-relaxed text-sage-100">
              Save practices you like and build a simple routine in the order you add them. Both are
              kept in this browser only.
            </p>
          </div>
          <ul role="list" className="grid gap-4 sm:grid-cols-2">
            {SAVED.map(({ Icon, ...entry }) => (
              <li key={entry.href} className="min-w-0">
                <Link
                  href={entry.href}
                  className={`group flex h-full items-center gap-4 rounded-2xl bg-white p-5 text-ink shadow-card transition-[box-shadow,translate] duration-300 ease-out hover:shadow-lift motion-safe:hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white`}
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
