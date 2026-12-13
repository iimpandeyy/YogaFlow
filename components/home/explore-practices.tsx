import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { PracticeCount } from "@/components/home/practice-count";
import { ArrowRightIcon } from "@/components/layout/icons";
import { focusRing } from "@/components/layout/focus-ring";
import { TYPE_ICON } from "@/components/practice/type-theme";
import type { PracticeType } from "@/lib/content";

type PracticeArea = {
  href: string;
  type: PracticeType;
  /** Paraphrases the SDD MVP scope only (SDD §2.2 / §6.1); no outcome claims. */
  description: string;
  /** Decorative image from the existing practice images (alt="" here). */
  image: string;
  /** Solid card base the image fades into; white text on it is >= 9:1. */
  base: string;
  /** Image-to-base fade. */
  fade: string;
  /** Decorative wave colour. */
  wave: string;
};

const PRACTICE_AREAS: readonly PracticeArea[] = [
  {
    href: "/yoga",
    type: "Yoga",
    description: "Browse a curated set of yoga poses.",
    image: "/images/practices/warrior-ii.webp",
    base: "bg-sage-800",
    fade: "from-sage-800 via-sage-800/75",
    wave: "text-sage-200/35",
  },
  {
    href: "/breathwork",
    type: "Breathwork",
    description: "Explore beginner-friendly breathing exercises.",
    image: "/images/practices/belly-breathing.webp",
    base: "bg-breath-900",
    fade: "from-breath-900 via-breath-900/75",
    wave: "text-breath-200/35",
  },
  {
    href: "/meditation",
    type: "Meditation",
    description: "Read guided meditation practice descriptions.",
    image: "/images/practices/breath-awareness-meditation.webp",
    base: "bg-calm-900",
    fade: "from-calm-900 via-calm-900/75",
    wave: "text-calm-200/40",
  },
];

function PracticeAreaCard({ area }: { area: PracticeArea }) {
  const Icon = TYPE_ICON[area.type];
  return (
    <li className="min-w-0">
      <Link
        href={area.href}
        className={`group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] text-white shadow-lift ring-1 ring-black/5 transition-[box-shadow,translate] duration-300 ease-out hover:shadow-[0_24px_48px_-18px_rgb(13_31_25/0.45)] motion-safe:hover:-translate-y-1.5 sm:flex-row lg:flex-col ${area.base} ${focusRing}`}
      >
        {/* The text comes first in the DOM, so the link name starts with the library name. */}
        <div className="relative z-10 -mt-20 flex flex-1 flex-col px-6 pb-6 sm:mt-0 sm:justify-center sm:py-8 lg:-mt-20 lg:justify-start lg:pt-0 lg:pb-7">
          <h3 className="flex items-center gap-3 font-serif text-[1.75rem] leading-tight font-semibold tracking-tight">
            <Icon className="h-7 w-7 shrink-0 text-gold-300" />
            {area.type}
          </h3>
          <p className="mt-2 leading-relaxed text-white/85">{area.description}</p>
          <span className="mt-5 inline-flex items-center gap-2 text-base font-semibold">
            <Suspense fallback={<span>{`Browse ${area.type}`}</span>}>
              <PracticeCount type={area.type} titleCase className="" />
            </Suspense>
            <ArrowRightIcon className="h-4 w-4 motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:translate-x-1" />
          </span>
          <svg
            aria-hidden="true"
            focusable="false"
            viewBox="0 0 200 60"
            fill="none"
            stroke="currentColor"
            className={`pointer-events-none absolute right-0 bottom-0 w-2/3 ${area.wave}`}
          >
            <path d="M0 52 C 50 50 90 20 200 14" strokeWidth="1.4" />
            <path d="M20 58 C 70 54 110 30 200 26" strokeWidth="1" />
            <path d="M50 60 C 100 58 140 40 200 38" strokeWidth="0.7" />
          </svg>
        </div>
        <div className="relative order-first aspect-[4/3] w-full overflow-hidden sm:aspect-auto sm:w-[44%] sm:shrink-0 lg:aspect-[4/3] lg:w-full">
          <Image
            src={area.image}
            alt=""
            width={1280}
            height={960}
            sizes="(min-width: 1280px) 400px, (min-width: 1024px) 31vw, (min-width: 640px) 44vw, 100vw"
            className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out motion-safe:group-hover:scale-[1.04]"
          />
          <div
            aria-hidden="true"
            className={`absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t to-transparent sm:hidden lg:block ${area.fade}`}
          />
        </div>
      </Link>
    </li>
  );
}

export function ExplorePractices() {
  return (
    <section aria-labelledby="practice-areas-heading" className="text-center">
      <h2
        id="practice-areas-heading"
        className="font-serif text-4xl font-semibold tracking-tight text-forest-900 sm:text-5xl"
      >
        Explore Practices
      </h2>
      <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-muted">
        Choose a practice, follow simple guidance, and build consistency.
      </p>
      <div aria-hidden="true" className="mx-auto mt-5 h-0.5 w-14 rounded-full bg-sage-600/60" />
      <ul role="list" className="mt-10 grid gap-6 text-left lg:mt-12 lg:grid-cols-3 lg:gap-7">
        {PRACTICE_AREAS.map((area) => (
          <PracticeAreaCard key={area.href} area={area} />
        ))}
      </ul>
    </section>
  );
}
